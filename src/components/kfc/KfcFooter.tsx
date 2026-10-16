import { Link } from 'react-router-dom';
import { Phone, Facebook, Twitter, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCountry } from '@/contexts/CountryContext';
import logoLight from '@/assets/kfc-logo-red.svg';
import logoDark from '@/assets/kfc-logo-white.svg';

const footerMenu = [
  { to: '/category/offers', ar: 'العروض', en: 'Offers' },
  { to: '/category/boxes', ar: 'وجبات البوكس', en: 'Box Meals' },
  { to: '/category/buckets', ar: 'الدلاء والوجبات العائلية', en: 'Buckets & Family Meals' },
  { to: '/category/desserts', ar: 'الحلويات', en: 'Desserts' },
];

const footerService = [
  { to: '/track-order', ar: 'تتبع الطلب', en: 'Track order' },
  { to: '/locations', ar: 'مواقع المطاعم', en: 'Locations' },
  { to: '/party-orders', ar: 'طلبات الحفلات', en: 'Party orders' },
  { to: '/orders', ar: 'الطلبات السابقة', en: 'Past orders' },
];

const footerLegal = [
  { to: '/legal/terms', ar: 'الشروط والأحكام', en: 'Terms & Conditions' },
  { to: '/legal/privacy', ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
  { to: '/legal/cookies', ar: 'الكوكيز والإعلانات', en: 'Cookies & Ads' },
  { to: '/legal/offer', ar: 'شروط عرض 50%', en: '50% Offer Terms' },
  { to: '/legal/advertiser', ar: 'هوية المُعلن', en: 'Advertiser Identity' },
  { to: '/legal/disclaimer', ar: 'إخلاء المسؤولية', en: 'Trademark Disclaimer' },
  { to: '/legal/refund', ar: 'الاسترجاع', en: 'Refunds' },
];

const KfcFooter = () => {
  const { lang } = useLanguage();
  const { country } = useCountry();

  return (
    <footer className="mt-10">
      {/* Dashed KFC stripe */}
      <div
        className="h-3 bg-primary"
        style={{
          maskImage: 'repeating-linear-gradient(90deg,#000 0 14px,transparent 14px 26px)',
          WebkitMaskImage: 'repeating-linear-gradient(90deg,#000 0 14px,transparent 14px 26px)',
        }}
      />
      <div className="bg-foreground text-background">
        <div className="container mx-auto px-4 py-8">
          <img src={logoLight} alt="KFC" className="h-9 w-auto object-contain mb-4 dark:hidden" />
          <img src={logoDark} alt="KFC" className="h-9 w-auto object-contain mb-4 hidden dark:block" />
          <p className="text-sm text-background/70 font-cairo leading-relaxed mb-7 max-w-md">
            {lang === 'ar'
              ? `دجاج كنتاكي ${country.nameAr} - التوابل الأصلية السرية المكونة من ١١ عشبة وبهار منذ ١٩٣٠.`
              : `KFC ${country.nameEn} - the original secret recipe of 11 herbs and spices since 1930.`}
          </p>

          <div className="grid sm:grid-cols-3 gap-7">
            <div>
              <h3 className="font-cairo font-extrabold text-sm mb-3">
                {lang === 'ar' ? 'قائمتنا' : 'Our menu'}
              </h3>
              <ul className="space-y-2">
                {footerMenu.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-background/70 hover:text-background font-cairo">
                      {lang === 'ar' ? l.ar : l.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-cairo font-extrabold text-sm mb-3">
                {lang === 'ar' ? 'خدمة العملاء' : 'Customer service'}
              </h3>
              <ul className="space-y-2">
                {footerService.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-background/70 hover:text-background font-cairo">
                      {lang === 'ar' ? l.ar : l.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-cairo font-extrabold text-sm mb-3">
                {lang === 'ar' ? 'تواصل معنا' : 'Contact us'}
              </h3>
              <a href="tel:1809090" className="flex items-center gap-2 text-sm text-background/70 font-cairo mb-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>{lang === 'ar' ? '١٨٠ ٩٠٩٠' : '180 9090'}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-background/70 font-cairo mb-4">
                <span className="bg-primary text-primary-foreground text-[9px] font-black px-1.5 py-0.5 rounded">{country.code}</span>
                <span>{lang === 'ar' ? country.nameAr : country.nameEn}</span>
              </div>
              <div className="flex items-center gap-3">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <span
                    key={i}
                    className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center text-background/80"
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Legal & compliance links (required for ad platform review) */}
          <div className="mt-7 pt-5 border-t border-background/10">
            <h3 className="font-cairo font-extrabold text-sm mb-3">
              {lang === 'ar' ? 'الشفافية والامتثال' : 'Transparency & compliance'}
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {footerLegal.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-xs text-background/70 hover:text-background font-cairo underline underline-offset-2">
                    {lang === 'ar' ? l.ar : l.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10">
          <div className="container mx-auto px-4 py-4 space-y-1 text-center">
            <p className="text-[11px] text-background/60 font-cairo leading-relaxed">
              {lang === 'ar'
                ? 'إخلاء مسؤولية: هذا الموقع نموذج تجريبي مستقل لأغراض العرض فقط، وليس متجراً رسمياً ولا مرتبطاً أو مرخّصاً من KFC / Yum! Brands. جميع العلامات التجارية تعود لأصحابها.'
                : 'Disclaimer: This site is an independent demo for display purposes only. It is not an official store and is not affiliated with or licensed by KFC / Yum! Brands. All trademarks belong to their respective owners.'}
            </p>
            <p className="text-xs text-background/50 font-cairo">
              {lang === 'ar'
                ? '© 2026 — جميع الحقوق محفوظة'
                : '© 2026 — All rights reserved'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default KfcFooter;
