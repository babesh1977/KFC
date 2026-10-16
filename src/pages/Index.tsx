import { getCountry } from '@/lib/money';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Truck, Clock, ShieldCheck, Flame } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import KfcHomeProductCard from '@/components/kfc/KfcHomeProductCard';
import FlashSaleCountdown from '@/components/FlashSaleCountdown';
import { Skeleton } from '@/components/ui/skeleton';

const useMenu = () =>
  useQuery({
    queryKey: ['kfc-menu'],
    queryFn: async () => {
      const [{ data: cats, error: e1 }, { data: prods, error: e2 }] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('products')
          .select('*, category:categories(slug, name_ar, name_en)')
          .order('sort_order', { ascending: true }),
      ]);
      if (e1) throw e1;
      if (e2) throw e2;
      return { cats: cats || [], prods: prods || [] };
    },
  });

const features = [
  {
    icon: Truck,
    ar: ['توصيل للمنزل والسيارة', `لجميع مناطق ${getCountry().nameAr}`],
    en: ['Home & car delivery', `All areas in ${getCountry().nameEn}`],
  },
  {
    icon: Clock,
    ar: ['خلال ٣٠ دقيقة', 'طلبك ساخن وطازج'],
    en: ['Within 30 minutes', 'Hot and fresh'],
  },
  {
    icon: ShieldCheck,
    ar: ['دفع آمن بالبطاقات', 'دفع إلكتروني مشفّر'],
    en: ['Secure card payment', 'Encrypted online payment'],
  },
];

const Index = () => {
  const { lang } = useLanguage();
  const { data, isLoading } = useMenu();
  const [active, setActive] = useState('');

  const cats = data?.cats || [];
  const prods = data?.prods || [];

  const grouped = useMemo(() => {
    const map = new Map<string, any[]>();
    for (const p of prods as any[]) {
      const slug = p.category?.slug;
      if (!slug) continue;
      if (!map.has(slug)) map.set(slug, []);
      map.get(slug)!.push(p);
    }
    return map;
  }, [prods]);

  useEffect(() => {
    if (!active && cats.length) setActive(cats[0].slug);
  }, [cats, active]);

  const items = grouped.get(active) || [];

  return (
    <Layout>
      <SEO
        title={lang === 'ar' ? `دجاج كنتاكي ${getCountry().nameAr} | اطلب أونلاين` : `KFC ${getCountry().nameEn} | Order Online`}
        description={
          lang === 'ar'
            ? `اطلب دجاج كنتاكي ${getCountry().nameAr} أونلاين — الدلاء، البوكسات، الزنجر، التويستر والحلويات مع توصيل سريع لكل المناطق.`
            : `Order KFC ${getCountry().nameEn} online — buckets, boxes, Zinger, Twisters and desserts with fast delivery across all areas.`
        }
        type="website"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="space-y-5 text-center md:text-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/30 px-4 py-1.5 text-xs font-bold font-cairo backdrop-blur">
              <Flame className="size-4" />
              {lang === 'ar'
                ? 'توصيل مجاني لجميع المناطق لفترة محدودة ، عرض خاص - خصم ٥٠٪ على جميع المنتجات'
                : 'Free delivery to all areas for a limited time, Special offer - 50% OFF all products'}
            </span>
            <h1 className="text-4xl font-black font-cairo leading-tight md:text-6xl">
              {lang === 'ar' ? 'طعم ما يقاوم' : 'Taste you can’t resist'}
              <br />
              {lang === 'ar' ? 'من دجاج كنتاكي' : 'from KFC'}
            </h1>
            <p className="mx-auto max-w-md text-sm font-cairo opacity-90 md:mx-0 md:text-base">
              {lang === 'ar'
                ? `١١ عشبة وبهار من التوابل السرية الأصلية. اطلب الآن ووصلك طلبك ساخن خلال ٣٠ دقيقة في جميع مناطق ${getCountry().nameAr}.`
                : `11 herbs and spices from the original secret recipe. Order now and get it hot within 30 minutes anywhere in ${getCountry().nameEn}.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="#menu"
                className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-8 text-sm font-black font-cairo text-background transition-colors hover:bg-foreground/90"
              >
                {lang === 'ar' ? 'اطلب الآن' : 'Order now'}
              </a>
              <a
                href="#menu"
                className="inline-flex h-10 items-center justify-center rounded-full border border-primary-foreground/40 bg-transparent px-8 text-sm font-bold font-cairo text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {lang === 'ar' ? 'تصفح العروض' : 'Browse offers'}
              </a>
            </div>
          </div>
          <div className="relative">
            {/* Warm pulsing glow behind the image */}
            <div
              aria-hidden="true"
              className="animate-hero-glow absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(255,255,255,0.45),rgba(255,255,255,0)_70%)] blur-xl"
            />
            <div className="animate-hero-sway relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/kfc/src/hero-bucket.jpg"
                  alt={
                    lang === 'ar'
                      ? 'دلو دجاج كنتاكي مع البطاطس والكولسلو'
                      : 'KFC chicken bucket with fries and coleslaw'
                  }
                  width={1408}
                  height={1008}
                  className="w-full object-cover"
                />
                {/* Moving light sweep */}
                <div
                  aria-hidden="true"
                  className="animate-hero-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flash sale countdown */}
      <FlashSaleCountdown />

      {/* Features */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-3">
        {features.map((f, i) => (
          <div key={i} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <f.icon className="size-5" />
            </span>
            <div>
              <p className="font-bold font-cairo text-foreground">{lang === 'ar' ? f.ar[0] : f.en[0]}</p>
              <p className="text-xs font-cairo text-muted-foreground">{lang === 'ar' ? f.ar[1] : f.en[1]}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Menu categories */}
      <section id="menu" className="mx-auto max-w-7xl px-4 py-6">
        <h2 className="mb-5 text-2xl font-black font-cairo text-foreground md:text-3xl">
          {lang === 'ar' ? 'تصفح القائمة' : 'Browse the menu'}
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide">
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-[124px] min-w-[130px] rounded-2xl" />
            ))}
          {cats.map((c: any) => {
            const on = c.slug === active;
            return (
              <button
                key={c.id}
                id={`cat-${c.slug}`}
                type="button"
                onClick={() => setActive(c.slug)}
                className={`group flex min-w-[130px] flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all duration-300 ${
                  on ? 'border-primary bg-primary/5 shadow-md' : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <img
                  src={c.image_url || '/placeholder.svg'}
                  alt={lang === 'ar' ? c.name_ar : c.name_en}
                  loading="lazy"
                  className="size-16 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <span className="text-xs font-bold font-cairo text-foreground">
                  {lang === 'ar' ? c.name_ar : c.name_en}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Products of the active category */}
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
            : items.map((p) => <KfcHomeProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* App promo */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-foreground px-6 py-10 text-center text-background shadow-lg">
          <h2 className="text-2xl font-black font-cairo md:text-4xl">
            {lang === 'ar' ? 'حمّل التطبيق واحصل على ' : 'Download the app and get '}
            <span className="text-primary">{lang === 'ar' ? 'خصم ٢٠٪' : '20% off'}</span>
          </h2>
          <p className="max-w-lg text-sm font-cairo opacity-80">
            {lang === 'ar'
              ? 'اجمع نقاط مع كل طلب واستبدلها بوجباتك المفضلة مجاناً.'
              : 'Collect points with every order and redeem them for your favourite meals for free.'}
          </p>
          <div className="flex gap-3">
            <Link
              to="/products"
              className="inline-flex h-10 items-center rounded-full bg-primary px-8 text-sm font-bold font-cairo text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              App Store
            </Link>
            <Link
              to="/products"
              className="inline-flex h-10 items-center rounded-full border border-background/30 px-8 text-sm font-bold font-cairo text-background transition-colors hover:bg-background/10"
            >
              Google Play
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
