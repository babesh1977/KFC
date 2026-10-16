import { getCountry } from '@/lib/money';
import { useMemo, useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Building2, Users, CalendarClock, Check, Minus, Plus, Loader2, MapPin, Store, Truck, Clock } from 'lucide-react';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { type KfcBranch } from '@/data/kfcBranches';
import { useCountry } from '@/contexts/CountryContext';
import { normalizePhone, syncVisitorIdentity, getVisitorSessionId } from '@/lib/visitorIdentity';

const eventTypes = [
  { id: 'corporate', ar: 'شركات ومكاتب', en: 'Corporate & offices' },
  { id: 'conference', ar: 'مؤتمرات وفعاليات', en: 'Conferences & events' },
  { id: 'wedding', ar: 'أعراس ومناسبات', en: 'Weddings & occasions' },
  { id: 'diwaniya', ar: 'دواوين وعزائم', en: 'Diwaniya & gatherings' },
];

const packages = [
  {
    id: 'p20',
    people: 20,
    price: 59.5,
    ar: ['٤٠ قطعة دجاج مقرمش', '١٠ أرز عائلي', '١٠ سلطة كول سلو', '٢٠ مشروب غازي'],
    en: ['40 pcs crispy chicken', '10 family rice', '10 coleslaw', '20 soft drinks'],
  },
  {
    id: 'p50',
    people: 50,
    price: 139.5,
    ar: ['١٠٠ قطعة دجاج مقرمش', '٢٥ أرز عائلي', '٢٥ سلطة كول سلو', '٥٠ مشروب غازي'],
    en: ['100 pcs crispy chicken', '25 family rice', '25 coleslaw', '50 soft drinks'],
  },
  {
    id: 'p100',
    people: 100,
    price: 269.0,
    ar: ['٢٠٠ قطعة دجاج مقرمش', '٥٠ أرز عائلي', '٥٠ سلطة كول سلو', '١٠٠ مشروب غازي'],
    en: ['200 pcs crispy chicken', '50 family rice', '50 coleslaw', '100 soft drinks'],
  },
];

// Parse "10:00 - 00:00" / "10:00 - 02:00" (24h) into [openHour, closeHour] where close can be >24
const parseHours = (en: string): [number, number] | null => {
  const m = en.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
  if (!m) return null;
  const open = Number(m[1]) + Number(m[2]) / 60;
  let close = Number(m[3]) + Number(m[4]) / 60;
  if (close <= open) close += 24; // past midnight
  return [open, close];
};

const fmtHour = (h: number) => {
  const n = ((Math.floor(h) % 24) + 24) % 24;
  return `${String(n).padStart(2, '0')}:00`;
};

const buildTimeSlots = (branch: KfcBranch | null): string[] => {
  const range = branch ? parseHours(branch.hoursEn) : null;
  const [open, close] = range ?? [10, 22];
  const slots: string[] = [];
  // 2-hour windows; last slot must end by close
  for (let s = Math.ceil(open); s + 2 <= close; s += 2) {
    slots.push(`${fmtHour(s)} - ${fmtHour(s + 2)}`);
  }
  return slots.length ? slots : [`${fmtHour(open)} - ${fmtHour(Math.min(close, open + 2))}`];
};

type Fulfillment = 'delivery' | 'pickup';

const CorporateOrders = () => {
  const { lang } = useLanguage();
  const { country, fmt } = useCountry();
  const ar = lang === 'ar';
  const [eventType, setEventType] = useState('corporate');
  const [selectedPackage, setSelectedPackage] = useState<string | null>('p50');
  const [people, setPeople] = useState(50);
  const [bulk, setBulk] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [fulfillment, setFulfillment] = useState<Fulfillment>('delivery');
  const [cityIdx, setCityIdx] = useState(0);
  const [branchId, setBranchId] = useState<string>('');
  const [form, setForm] = useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    address: '',
    notes: '',
  });

  const cities = country.cities;
  const city = cities[Math.min(cityIdx, cities.length - 1)];
  const branch = useMemo(
    () => city.branches.find((b) => b.id === branchId) ?? city.branches[0],
    [city, branchId]
  );
  const timeSlots = useMemo(() => buildTimeSlots(branch), [branch]);

  // Keep form.time aligned with the current branch's available slots
  useEffect(() => {
    if (!timeSlots.includes(form.time)) {
      setForm((f) => ({ ...f, time: timeSlots[Math.min(2, timeSlots.length - 1)] ?? '' }));
    }
  }, [timeSlots, form.time]);

  // Reset branch when city changes
  useEffect(() => {
    if (!city.branches.some((b) => b.id === branchId)) {
      setBranchId(city.branches[0].id);
    }
  }, [city, branchId]);

  const { data: products = [] } = useQuery({
    queryKey: ['corporate-bulk-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id, name_ar, name_en, price, image_url')
        .eq('in_stock', true)
        .order('sort_order', { ascending: true })
        .limit(24);
      if (error) throw error;
      return data ?? [];
    },
  });

  const packageTotal = useMemo(
    () => packages.find((p) => p.id === selectedPackage)?.price ?? 0,
    [selectedPackage]
  );

  const bulkTotal = useMemo(
    () =>
      Object.entries(bulk).reduce((sum, [id, qty]) => {
        const p = products.find((x) => x.id === id);
        return sum + (p ? Number(p.price) * qty : 0);
      }, 0),
    [bulk, products]
  );

  const total = packageTotal + bulkTotal;

  const setQty = (id: string, delta: number) =>
    setBulk((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date) {
      toast.error(ar ? 'يرجى تعبئة الاسم والهاتف وتاريخ التوصيل' : 'Please fill name, phone and delivery date');
      return;
    }
    if (fulfillment === 'delivery' && !form.address.trim()) {
      toast.error(ar ? 'يرجى إدخال عنوان التوصيل بالتفصيل' : 'Please enter the full delivery address');
      return;
    }
    setSubmitting(true);
    const items = Object.entries(bulk).map(([id, qty]) => {
      const p = products.find((x) => x.id === id);
      return {
        product_id: id,
        name_ar: p?.name_ar ?? '',
        name_en: p?.name_en ?? '',
        quantity: qty,
        unit_price: Number(p?.price ?? 0),
      };
    });

    const areaLabel = ar ? city.ar : city.en;
    const branchLabel = ar ? branch.ar : branch.en;
    const branchAddr = ar ? branch.addrAr : branch.addrEn;
    const branchHours = ar ? branch.hoursAr : branch.hoursEn;
    const fulfillmentNote =
      fulfillment === 'pickup'
        ? (ar
            ? `الاستلام من الفرع: ${branchLabel} — ${branchAddr} — ساعات العمل: ${branchHours}`
            : `Pickup from branch: ${branchLabel} — ${branchAddr} — Hours: ${branchHours}`)
        : (ar
            ? `التوصيل عبر فرع: ${branchLabel} — ${branchAddr} — ساعات العمل: ${branchHours}`
            : `Delivery via branch: ${branchLabel} — ${branchAddr} — Hours: ${branchHours}`);
    const mergedNotes = [fulfillmentNote, form.notes].filter(Boolean).join('\n');

    const normalizedPhone = normalizePhone(form.phone);
    const { error } = await supabase.from('corporate_orders').insert({
      company_name: form.company || null,
      contact_name: form.name.trim(),
      contact_phone: normalizedPhone || form.phone.trim(),
      contact_email: form.email || null,
      event_type: eventType,
      people_count: people,
      delivery_date: form.date,
      delivery_time: form.time,
      area: areaLabel,
      address: fulfillment === 'pickup' ? `${branchLabel} — ${branchAddr}` : form.address,
      package_id: selectedPackage,
      items,
      estimated_total: Number(total.toFixed(3)),
      notes: mergedNotes,
      visitor_session_id: getVisitorSessionId(),
    } as any);
    setSubmitting(false);

    if (error) {
      toast.error(ar ? 'تعذّر إرسال الطلب، حاول مرة أخرى' : 'Could not send the request, please try again');
      return;
    }
    await syncVisitorIdentity({ name: form.name.trim(), phone: normalizedPhone, email: form.email || undefined });
    toast.success(ar ? 'تم استلام طلبك، سيتواصل معك فريق الشركات خلال ساعة' : 'Request received, our corporate team will contact you within an hour');
    setForm({ company: '', name: '', phone: '', email: '', date: '', time: timeSlots[Math.min(2, timeSlots.length - 1)] ?? '', address: '', notes: '' });
    setBulk({});
  };

  const field =
    'w-full h-11 rounded-xl border border-border bg-background px-3 font-cairo text-sm text-foreground';

  return (
    <Layout>
      <SEO
        title={ar ? `طلبات الشركات والمناسبات | دجاج كنتاكي ${getCountry().nameAr}` : `Corporate & event orders | KFC ${getCountry().nameEn}`}
        description={
          ar
            ? 'اطلب وجبات جماعية للشركات والمؤتمرات والمناسبات مع اختيار الفرع وساعات العمل الفعلية.'
            : 'Order bulk catering for companies, conferences and events with real branch hours and pickup options.'
        }
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-2">
          <Building2 className="w-6 h-6 text-primary" />
          <h1 className="font-cairo font-black text-3xl text-foreground">
            {ar ? 'طلبات الشركات والمناسبات' : 'Corporate & event orders'}
          </h1>
        </div>
        <p className="font-cairo text-sm text-muted-foreground mb-7">
          {ar
            ? 'طلب جماعي بأسعار خاصة مع اختيار الفرع وساعات العمل الفعلية للتوصيل أو الاستلام'
            : 'Bulk orders at special rates with real branch hours for delivery or pickup'}
        </p>

        {/* Event type */}
        <h2 className="font-cairo font-bold text-lg text-foreground mb-3">
          {ar ? 'نوع المناسبة' : 'Event type'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
          {eventTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setEventType(t.id)}
              className={`h-11 rounded-xl border font-cairo text-sm transition-colors ${
                eventType === t.id
                  ? 'border-primary bg-primary text-primary-foreground font-bold'
                  : 'border-border bg-card text-foreground'
              }`}
            >
              {ar ? t.ar : t.en}
            </button>
          ))}
        </div>

        {/* Packages */}
        <h2 className="font-cairo font-bold text-lg text-foreground mb-3">
          {ar ? 'الباقات الجاهزة' : 'Ready packages'}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          {packages.map((p) => {
            const active = selectedPackage === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPackage(active ? null : p.id);
                  if (!active) setPeople(p.people);
                }}
                className={`text-start rounded-2xl border p-4 transition-all ${
                  active ? 'border-primary shadow-lg ring-1 ring-primary' : 'border-border hover:shadow-md'
                } bg-card`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="font-cairo font-bold text-foreground">
                    {ar ? `${p.people} شخص` : `${p.people} guests`}
                  </span>
                </div>
                <div className="font-cairo font-black text-primary text-xl mb-3">
                  {fmt(p.price)}
                </div>
                <ul className="space-y-1">
                  {(ar ? p.ar : p.en).map((line) => (
                    <li key={line} className="flex items-start gap-1.5 font-cairo text-xs text-muted-foreground">
                      <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      {line}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Bulk items */}
        <h2 className="font-cairo font-bold text-lg text-foreground mb-1">
          {ar ? 'طلب جماعي إضافي' : 'Additional bulk items'}
        </h2>
        <p className="font-cairo text-xs text-muted-foreground mb-3">
          {ar ? 'أضف كميات من أصناف القائمة حسب حاجتك' : 'Add quantities from the menu as needed'}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {products.map((p) => (
            <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
              {p.image_url && (
                <img
                  src={p.image_url}
                  alt={ar ? p.name_ar : p.name_en}
                  loading="lazy"
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="font-cairo font-bold text-sm text-foreground truncate">
                  {ar ? p.name_ar : p.name_en}
                </div>
                <div className="font-cairo text-xs text-primary font-bold">
                  {fmt(Number(p.price))}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={ar ? 'إنقاص' : 'Decrease'}
                  onClick={() => setQty(p.id, -1)}
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-foreground"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-cairo font-bold text-sm w-6 text-center text-foreground">
                  {bulk[p.id] ?? 0}
                </span>
                <button
                  type="button"
                  aria-label={ar ? 'زيادة' : 'Increase'}
                  onClick={() => setQty(p.id, 1)}
                  className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-5 max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <CalendarClock className="w-5 h-5 text-primary" />
            <h2 className="font-cairo font-bold text-lg text-foreground">
              {ar ? 'بيانات الطلب' : 'Order details'}
            </h2>
          </div>

          {/* Fulfillment mode */}
          <div className="mb-4">
            <span className="font-cairo text-xs text-muted-foreground block mb-2">
              {ar ? 'طريقة الاستلام' : 'Fulfillment'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`h-11 rounded-xl border font-cairo text-sm flex items-center justify-center gap-2 ${
                  fulfillment === 'delivery'
                    ? 'border-primary bg-primary text-primary-foreground font-bold'
                    : 'border-border bg-card text-foreground'
                }`}
              >
                <Truck className="w-4 h-4" />
                {ar ? 'توصيل' : 'Delivery'}
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`h-11 rounded-xl border font-cairo text-sm flex items-center justify-center gap-2 ${
                  fulfillment === 'pickup'
                    ? 'border-primary bg-primary text-primary-foreground font-bold'
                    : 'border-border bg-card text-foreground'
                }`}
              >
                <Store className="w-4 h-4" />
                {ar ? 'استلام من الفرع' : 'Pickup from branch'}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className={field}
              placeholder={ar ? 'اسم الشركة / الجهة' : 'Company / organization'}
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
            <input
              className={field}
              placeholder={ar ? 'اسم المسؤول *' : 'Contact name *'}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className={field}
              type="tel"
              placeholder={ar ? 'رقم الهاتف *' : 'Phone number *'}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
            <input
              className={field}
              type="email"
              placeholder={ar ? 'البريد الإلكتروني' : 'Email'}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <label className="sm:col-span-2">
              <span className="font-cairo text-xs text-muted-foreground block mb-1">
                {ar ? 'عدد الأشخاص' : 'Number of guests'}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={ar ? 'إنقاص العدد' : 'Decrease guests'}
                  onClick={() => setPeople((n) => Math.max(1, n - 5))}
                  className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-foreground"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={people}
                  onChange={(e) => setPeople(Math.min(5000, Math.max(1, Number(e.target.value) || 1)))}
                  className={`${field} text-center max-w-[120px]`}
                />
                <button
                  type="button"
                  aria-label={ar ? 'زيادة العدد' : 'Increase guests'}
                  onClick={() => setPeople((n) => Math.min(5000, n + 5))}
                  className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </label>

            {/* City + branch */}
            <label>
              <span className="font-cairo text-xs text-muted-foreground block mb-1">
                {ar ? 'المدينة / المحافظة' : 'City / governorate'}
              </span>
              <select
                className={field}
                value={cityIdx}
                onChange={(e) => setCityIdx(Number(e.target.value))}
              >
                {cities.map((c, i) => (
                  <option key={c.en} value={i}>
                    {ar ? c.ar : c.en}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="font-cairo text-xs text-muted-foreground block mb-1">
                {ar ? 'الفرع' : 'Branch'}
              </span>
              <select
                className={field}
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
              >
                {city.branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {ar ? b.ar : b.en}
                  </option>
                ))}
              </select>
            </label>

            {/* Branch summary */}
            <div className="sm:col-span-2 rounded-xl border border-border bg-background p-3 space-y-1.5">
              <div className="flex items-start gap-2 font-cairo text-sm text-foreground">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>{ar ? branch.addrAr : branch.addrEn}</span>
              </div>
              <div className="flex items-start gap-2 font-cairo text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>
                  {ar ? 'ساعات العمل: ' : 'Hours: '}
                  {ar ? branch.hoursAr : branch.hoursEn}
                </span>
              </div>
            </div>

            <label>
              <span className="font-cairo text-xs text-muted-foreground block mb-1">
                {ar ? 'تاريخ التوصيل *' : 'Delivery date *'}
              </span>
              <input
                className={field}
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </label>
            <label>
              <span className="font-cairo text-xs text-muted-foreground block mb-1">
                {fulfillment === 'pickup'
                  ? (ar ? 'وقت الاستلام *' : 'Pickup time *')
                  : (ar ? 'وقت التوصيل *' : 'Delivery time *')}
              </span>
              <select
                className={field}
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              >
                {timeSlots.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <span className="font-cairo text-[11px] text-muted-foreground block mt-1">
                {ar ? 'الأوقات المعروضة ضمن ساعات عمل الفرع' : 'Slots limited to branch operating hours'}
              </span>
            </label>

            {fulfillment === 'delivery' && (
              <input
                className={`${field} sm:col-span-2`}
                placeholder={ar ? 'العنوان بالتفصيل (قطعة، شارع، مبنى)' : 'Full delivery address (block, street, building)'}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
            )}
            <textarea
              className="sm:col-span-2 w-full rounded-xl border border-border bg-background p-3 font-cairo text-sm text-foreground min-h-24"
              placeholder={ar ? 'ملاحظات إضافية (تجهيزات، فواتير، شروط خاصة)' : 'Additional notes (setup, invoicing, special terms)'}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
            <div className="font-cairo text-sm text-muted-foreground">
              {ar ? 'الإجمالي التقديري' : 'Estimated total'}
              <span className="font-black text-primary text-xl ms-2">
                {fmt(total)}
              </span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="h-12 px-6 rounded-xl bg-primary text-primary-foreground font-cairo font-bold text-base shadow-lg disabled:opacity-60 flex items-center gap-2"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {ar ? 'إرسال الطلب' : 'Send request'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CorporateOrders;
