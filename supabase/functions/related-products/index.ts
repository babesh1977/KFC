import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

/**
 * Returns "frequently bought together" product ids based on a seed product
 * or a list of cart product ids. Uses real order_items co-occurrence data,
 * with sensible category-based fallback when there is not enough history.
 */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { productIds = [], limit = 4 } = await req.json();
    if (!Array.isArray(productIds) || productIds.length === 0) {
      return new Response(JSON.stringify({ productIds: [] }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // 1) Find orders that contain any of the seed products
    const { data: seedRows } = await supabase
      .from('order_items')
      .select('order_id')
      .in('product_id', productIds)
      .limit(500);

    const orderIds = Array.from(new Set((seedRows || []).map((r: any) => r.order_id)));

    let coIds: string[] = [];
    if (orderIds.length > 0) {
      // 2) Find other products in those orders
      const { data: coRows } = await supabase
        .from('order_items')
        .select('product_id')
        .in('order_id', orderIds)
        .limit(2000);

      const counts = new Map<string, number>();
      (coRows || []).forEach((r: any) => {
        const pid = r.product_id;
        if (!pid || productIds.includes(pid)) return;
        counts.set(pid, (counts.get(pid) || 0) + 1);
      });
      coIds = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([id]) => id);
    }

    // 3) Fallback: same category, exclude seeds
    if (coIds.length < limit) {
      const { data: seedProducts } = await supabase
        .from('products')
        .select('category_id')
        .in('id', productIds);
      const categoryIds = Array.from(
        new Set((seedProducts || []).map((p: any) => p.category_id).filter(Boolean))
      );
      if (categoryIds.length > 0) {
        const { data: fallback } = await supabase
          .from('products')
          .select('id')
          .in('category_id', categoryIds)
          .eq('in_stock', true)
          .limit(limit * 3);
        const fallbackIds = (fallback || [])
          .map((p: any) => p.id)
          .filter((id: string) => !productIds.includes(id) && !coIds.includes(id));
        coIds = [...coIds, ...fallbackIds].slice(0, limit);
      }
    }

    // 4) Last-resort fallback: featured products
    if (coIds.length < limit) {
      const { data: featured } = await supabase
        .from('products')
        .select('id')
        .eq('featured', true)
        .eq('in_stock', true)
        .limit(limit * 2);
      const extra = (featured || [])
        .map((p: any) => p.id)
        .filter((id: string) => !productIds.includes(id) && !coIds.includes(id));
      coIds = [...coIds, ...extra].slice(0, limit);
    }

    return new Response(JSON.stringify({ productIds: coIds }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('related-products error:', e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : 'Unknown error', productIds: [] }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});