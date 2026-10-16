import { getCountry } from '@/lib/money';
import { useState } from 'react';
import { Users, Check } from 'lucide-react';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCountry } from '@/contexts/CountryContext';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { normalizePhone, syncVisitorIdentity, getVisitorSessionId } from '@/lib/visitorIdentity';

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

const PartyOrders = () => {
  const { lang } = useLanguage();
  const { fmt } = useCountry();
  const [selected, setSelected] = useState('p50');
  const [form, setForm] = useState({ name: '', phone: '', date: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const phone = normalizePhone(form.phone);
    if (!name || !phone || !form.date) {
      toast.error(lang === 'ar' ? 'يرجى تعبئة الاسم والهاتف والتاريخ' : 'Please fill name, phone and date');
      return;
    }
    const pkg = packages.find((p) => p.id === selected)!;
    setSubmitting(true);
    const items = (lang === 'ar' ? pkg.ar : pkg.en).map((label) => ({ label, qty: 1 }));
    const { error } = await supabase.from('corporate_orders').insert({
      contact_name: name,
      contact_phone: phone,
      event_type: 'party',
      people_count: pkg.people,
      delivery_date: form.date,
      delivery_time: '—',
      package_id: pkg.id,
      items,
      estimated_total: Number(pkg.price.toFixed(3)),
      notes: form.notes || null,
      visitor_session_id: getVisitorSessionId(),
    } as any);
    setSubmitting(false);
    if (error) {
      toast.error(lang === 'ar' ? 'تعذّر إرسال الطلب، حاول مرة أخرى' : 'Could not send the request, please try again');
      return;
    }
    await syncVisitorIdentity({ name, phone });
    toast.success(
      lang === 'ar' ? 'تم استلام طلبك، سنتواصل معك قريباً' : 'Request received, we will contact you soon'
    );
    setForm({ name: '', phone: '', date: '', notes: '' });
  };

  const field = 'w-full h-11 rounded-xl border border-border bg-background px-3 font-cairo text-sm';

  return (
    <Layout>
      <SEO
        title={lang === 'ar' ? `طلبات الحفلات | دجاج كنتاكي ${getCountry().nameAr}` : `Party orders | KFC ${getCountry().nameEn}`}
        description={lang === 'ar' ? `باقات حفلات ومناسبات من دجاج كنتاكي ${getCountry().nameAr} لـ ٢٠ و٥٠ و١٠٠ شخص.` : `KFC ${getCountry().nameEn} party packages for 20, 50 and 100 guests.`}
      />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-cairo font-black text-3xl text-foreground mb-2">
          {lang === 'ar' ? 'طلبات الحفلات' : 'Party orders'}
        </h1>
        <p className="font-cairo text-sm text-muted-foreground mb-7">
          {lang === 'ar' ? 'باقات جاهزة لمناسباتك ودواوينك بأسعار خاصة' : 'Ready packages for your events at special prices'}
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {packages.map((p) => {
            const on = p.id === selected;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p.id)}
                className={`text-start rounded-2xl border p-5 transition-colors ${
                  on ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-primary font-cairo font-extrabold text-sm mb-2">
                  <Users className="w-4 h-4" />
                  {lang === 'ar' ? `${p.people} شخص` : `${p.people} people`}
                </span>
                <p className="font-cairo font-black text-2xl text-foreground tabular-nums mb-3">
                  {fmt(p.price)}
                </p>
                <ul className="space-y-1.5">
                  {(lang === 'ar' ? p.ar : p.en).map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground font-cairo">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <form onSubmit={submit} className="max-w-xl rounded-2xl border border-border bg-card p-5 space-y-3">
          <h2 className="font-cairo font-extrabold text-lg text-foreground">
            {lang === 'ar' ? 'اطلب عرض سعر' : 'Request a quote'}
          </h2>
          <input
            required
            className={field}
            placeholder={lang === 'ar' ? 'الاسم' : 'Name'}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="tel"
            className={field}
            placeholder={lang === 'ar' ? 'رقم الهاتف' : 'Phone number'}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            required
            type="date"
            className={field}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <textarea
            rows={3}
            className="w-full rounded-xl border border-border bg-background p-3 font-cairo text-sm"
            placeholder={lang === 'ar' ? 'ملاحظات إضافية' : 'Additional notes'}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-cairo font-extrabold hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            {submitting
              ? (lang === 'ar' ? 'جارٍ الإرسال…' : 'Sending…')
              : (lang === 'ar' ? 'إرسال الطلب' : 'Send request')}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default PartyOrders;
