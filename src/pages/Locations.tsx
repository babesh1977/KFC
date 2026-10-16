import { MapPin, Clock, Phone, Car, Truck, Store } from 'lucide-react';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCountry } from '@/contexts/CountryContext';


const services = [
  { Icon: Truck, ar: 'توصيل', en: 'Delivery' },
  { Icon: Car, ar: 'خدمة السيارة', en: 'Drive-thru' },
  { Icon: Store, ar: 'استلام من الفرع', en: 'Pickup' },
];

const Locations = () => {
  const { lang } = useLanguage();
  const { country } = useCountry();
  const countryName = lang === 'ar' ? country.nameAr : country.nameEn;
  const branches = country.cities.flatMap((c) =>
    c.branches.map((b) => ({ ar: b.ar, en: b.en, addrAr: b.addrAr, addrEn: b.addrEn, hoursAr: b.hoursAr, hoursEn: b.hoursEn })),
  );

  return (
    <Layout>
      <SEO
        title={lang === 'ar' ? `مواقع المطاعم | دجاج كنتاكي ${countryName}` : `Locations | KFC ${countryName}`}
        description={lang === 'ar' ? `فروع دجاج كنتاكي في ${countryName} مع أوقات العمل والخدمات المتاحة.` : `KFC ${countryName} branches with opening hours and available services.`}
      />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-cairo font-black text-3xl text-foreground mb-2">
          {lang === 'ar' ? 'مواقع المطاعم' : 'Restaurant locations'}
        </h1>
        <p className="font-cairo text-sm text-muted-foreground mb-7">
          {lang === 'ar' ? 'اختر أقرب فرع إليك واستمتع بالوجبة ساخنة' : 'Pick your nearest branch and enjoy your meal hot'}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map((b) => (
            <article key={b.en} className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-cairo font-extrabold text-lg text-foreground mb-2">
                {lang === 'ar' ? b.ar : b.en}
              </h2>
              <p className="flex items-start gap-2 text-sm text-muted-foreground font-cairo mb-1.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                {lang === 'ar' ? b.addrAr : b.addrEn}
              </p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground font-cairo mb-1.5">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                {lang === 'ar' ? b.hoursAr : b.hoursEn}
              </p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground font-cairo mb-4">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                {lang === 'ar' ? '١٨٠ ٩٠٩٠' : '180 9090'}
              </p>
              <div className="flex flex-wrap gap-2">
                {services.map(({ Icon, ar, en }) => (
                  <span key={en} className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 text-xs font-cairo font-bold text-foreground">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                    {lang === 'ar' ? ar : en}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Locations;
