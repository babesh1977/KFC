import { useMemo, useState } from 'react';
import { formatAmount as fmtAmount, currencyLabel, getCountry } from '@/lib/money';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Receipt, Search, Clock, MapPin, Package, Loader2 } from 'lucide-react';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { getMyOrderNumbers, getMyPhone } from '@/lib/myOrders';
import { normalizePhone } from '@/lib/visitorIdentity';

const statusLabels: Record<string, { ar: string; en: string; cls: string }> = {
  pending: { ar: 'قيد الانتظار', en: 'Pending', cls: 'bg-muted text-muted-foreground' },
  confirmed: { ar: 'تم التأكيد', en: 'Confirmed', cls: 'bg-primary/10 text-primary' },
  preparing: { ar: 'قيد التحضير', en: 'Preparing', cls: 'bg-primary/10 text-primary' },
  on_the_way: { ar: 'في الطريق', en: 'On the way', cls: 'bg-primary/15 text-primary' },
  delivered: { ar: 'تم التوصيل', en: 'Delivered', cls: 'bg-primary text-primary-foreground' },
  cancelled: { ar: 'ملغي', en: 'Cancelled', cls: 'bg-destructive/10 text-destructive' },
};

const PastOrders = () => {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const [phoneInput, setPhoneInput] = useState('');
  const [lookupPhone, setLookupPhone] = useState<string | null>(null);

  const orderNumbers = useMemo(() => getMyOrderNumbers(), []);
  const phone = lookupPhone ?? getMyPhone();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['my-orders', phone, orderNumbers.join(',')],
    queryFn: async () => {
      if (!phone && orderNumbers.length === 0) return [];
      let query = supabase
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false })
        .limit(50);

      if (phone && orderNumbers.length > 0) {
        query = query.or(
          `customer_phone.eq.${phone},order_number.in.(${orderNumbers.join(',')})`
        );
      } else if (phone) {
        query = query.eq('customer_phone', phone);
      } else {
        query = query.in('order_number', orderNumbers);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
  });

  const fmt = (n: number) => `${fmtAmount(Number(n || 0))} ${currencyLabel(ar ? 'ar' : 'en')}`;

  return (
    <Layout>
      <SEO
        title={ar ? `طلباتي | دجاج كنتاكي ${getCountry().nameAr}` : `My orders | KFC ${getCountry().nameEn}`}
        description={
          ar
            ? 'استعرض طلباتك السابقة مع وقت التوصيل والتكلفة وتابع حالة طلبك الحالي.'
            : 'Review your previous orders with delivery time and cost, and track your current order.'
        }
      />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-cairo font-black text-3xl text-foreground mb-2">
          {ar ? 'طلباتي' : 'My orders'}
        </h1>
        <p className="font-cairo text-sm text-muted-foreground mb-6">
          {ar ? 'كل طلباتك السابقة مع وقت التوصيل والتكلفة' : 'All your past orders with delivery time and cost'}
        </p>

        {/* Phone lookup */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const p = normalizePhone(phoneInput);
            if (p) setLookupPhone(p);
          }}
          className="flex flex-wrap gap-2 mb-7"
        >
          <input
            className="h-11 flex-1 min-w-[200px] rounded-xl border border-border bg-background px-3 font-cairo text-sm text-foreground"
            type="tel"
            placeholder={ar ? 'ابحث برقم الهاتف' : 'Search by phone number'}
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
          />
          <button
            type="submit"
            className="h-11 px-5 rounded-xl bg-primary text-primary-foreground font-cairo font-extrabold flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            {ar ? 'عرض الطلبات' : 'Show orders'}
          </button>
        </form>

        {isLoading && (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}

        {!isLoading && orders.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <span className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <Receipt className="w-7 h-7" />
            </span>
            <p className="font-cairo font-extrabold text-lg text-foreground mb-1">
              {ar ? 'لا توجد طلبات سابقة' : 'No previous orders'}
            </p>
            <p className="font-cairo text-sm text-muted-foreground mb-6">
              {ar ? 'ابدأ طلبك الأول أو ابحث برقم هاتفك' : 'Place your first order or search with your phone number'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/products"
                className="h-11 px-6 rounded-xl bg-primary text-primary-foreground font-cairo font-extrabold flex items-center hover:bg-primary/90 transition-colors"
              >
                {ar ? 'تصفح القائمة' : 'Browse menu'}
              </Link>
              <Link
                to="/track-order"
                className="h-11 px-6 rounded-xl border border-border text-foreground font-cairo font-extrabold flex items-center gap-2 hover:bg-muted transition-colors"
              >
                <Search className="w-4 h-4" />
                {ar ? 'تتبع الطلب' : 'Track order'}
              </Link>
            </div>
          </div>
        )}

        <div className="grid gap-4">
          {orders.map((o: any) => {
            const st = statusLabels[o.status] ?? statusLabels.pending;
            const items = o.order_items ?? [];
            return (
              <div key={o.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="font-cairo font-black text-foreground">#{o.order_number}</div>
                  <span className={`px-3 py-1 rounded-full font-cairo text-xs font-bold ${st.cls}`}>
                    {ar ? st.ar : st.en}
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-3 mb-3">
                  <div className="flex items-center gap-2 font-cairo text-xs text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary shrink-0" />
                    {o.delivery_window || o.delivery_date
                      ? (o.delivery_window || o.delivery_date)
                      : new Date(o.created_at).toLocaleString(ar ? 'ar-KW' : 'en-GB')}
                  </div>
                  <div className="flex items-center gap-2 font-cairo text-xs text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    {o.area || (ar ? 'غير محدد' : 'Not specified')}
                  </div>
                  <div className="flex items-center gap-2 font-cairo text-xs text-muted-foreground">
                    <Package className="w-4 h-4 text-primary shrink-0" />
                    {ar ? `${items.length} صنف` : `${items.length} items`}
                  </div>
                </div>

                {items.length > 0 && (
                  <ul className="mb-3 space-y-1">
                    {items.slice(0, 4).map((it: any) => (
                      <li key={it.id} className="font-cairo text-xs text-foreground flex justify-between gap-3">
                        <span className="truncate">
                          {it.quantity} × {ar ? it.product_name_ar : it.product_name_en}
                        </span>
                        <span className="text-muted-foreground shrink-0">
                          {fmt(Number(it.unit_price) * it.quantity)}
                        </span>
                      </li>
                    ))}
                    {items.length > 4 && (
                      <li className="font-cairo text-xs text-muted-foreground">
                        {ar ? `+ ${items.length - 4} أصناف أخرى` : `+ ${items.length - 4} more items`}
                      </li>
                    )}
                  </ul>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                  <div className="font-cairo text-sm text-muted-foreground">
                    {ar ? 'التكلفة الإجمالية' : 'Total cost'}
                    <span className="font-black text-primary text-lg ms-2">{fmt(o.total)}</span>
                  </div>
                  <Link
                    to={`/track-order/${o.order_number}`}
                    className="h-10 px-5 rounded-xl bg-primary text-primary-foreground font-cairo font-extrabold text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors"
                  >
                    <Search className="w-4 h-4" />
                    {ar ? 'تتبع الطلب' : 'Track order'}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default PastOrders;
