import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Body {
  subscription_id: string;
  customer_phone: string;
  action: "pause" | "resume" | "cancel" | "skip";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;
    if (!body?.subscription_id || !body?.customer_phone || !body?.action) {
      return new Response(JSON.stringify({ error: "Missing fields" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data: sub, error: fetchErr } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("id", body.subscription_id)
      .eq("customer_phone", body.customer_phone)
      .maybeSingle();

    if (fetchErr || !sub) {
      return new Response(JSON.stringify({ error: "Subscription not found" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const updates: Record<string, unknown> = {};
    if (body.action === "pause") updates.status = "paused";
    if (body.action === "cancel") updates.status = "cancelled";
    if (body.action === "resume") updates.status = "active";
    if (body.action === "skip") {
      // Get plan frequency
      const { data: plan } = await supabase
        .from("subscription_plans").select("frequency").eq("id", sub.plan_id).maybeSingle();
      const days = plan?.frequency === "monthly" ? 30 : plan?.frequency === "biweekly" ? 14 : 7;
      const next = new Date(sub.next_delivery_date);
      next.setDate(next.getDate() + days);
      updates.next_delivery_date = next.toISOString().slice(0, 10);
    }

    const { data: updated, error: updErr } = await supabase
      .from("subscriptions")
      .update(updates)
      .eq("id", body.subscription_id)
      .select()
      .single();

    if (updErr) throw updErr;

    return new Response(JSON.stringify({ subscription: updated }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});