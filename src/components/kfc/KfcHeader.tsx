import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, MapPin, X, Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import { useCountry } from '@/contexts/CountryContext';

import { useCart } from '@/contexts/CartContext';
import { useTheme } from '@/contexts/ThemeContext';
import CountrySelector from '@/components/kfc/CountrySelector';
import logoLight from '@/assets/kfc-logo-red.svg';
import logoDark from '@/assets/kfc-logo-white.svg';

const buildTicker = () => ({
  ar: [
    'أشهى دجاج مقلي مقرمش — توصيل مجاني وخصم ٥٠٪ لفترة محدودة',
    'اطلب الآن واستلم طازجاً عند بابك خلال ٣٠ دقيقة',
    'عرض اليوم: خصم نصف السعر على كل المنتجات',
    'دفع آمن — استلام من الفرع أو توصيل للمنزل والسيارة',
    'وجبات عائلية، سندويتشات، وحلويات — كلها بنصف الثمن',
  ],
  en: [
    'Crispy fried chicken — free delivery & 50% off for a limited time',
    'Order now and get it fresh at your door in 30 minutes',
    "Today's deal: 50% off every item on the menu",
    'Secure payment — pickup or home & car delivery',
    'Family meals, sandwiches & desserts — all half price',
  ],
});

export const menuLinks = [
  { to: '/category/offers', ar: 'العروض', en: 'Offers' },
  { to: '/category/boxes', ar: 'وجبات البوكس', en: 'Box Meals' },
  { to: '/category/sandwiches', ar: 'السندويتشات', en: 'Sandwiches' },
  { to: '/category/twisters', ar: 'التويستر والرابس', en: 'Twisters & Wraps' },
  { to: '/category/buckets', ar: 'الدلاء والوجبات العائلية', en: 'Buckets & Family Meals' },
  { to: '/category/rice', ar: 'الأرز والوجبات', en: 'Rice & Bowls' },
  { to: '/category/sides', ar: 'الإضافات والمشروبات', en: 'Sides & Drinks' },
  { to: '/category/desserts', ar: 'الحلويات', en: 'Desserts' },
];

export const serviceLinks = [
  { to: '/track-order', ar: 'تتبع الطلب', en: 'Track order' },
  { to: '/locations', ar: 'مواقع المطاعم', en: 'Locations' },
  { to: '/party-orders', ar: 'طلبات الحفلات', en: 'Party orders' },
  { to: '/corporate-orders', ar: 'طلبات الشركات والمناسبات', en: 'Corporate & events' },
  { to: '/orders', ar: 'طلباتي', en: 'My orders' },
];

const KfcHeader = () => {
  const { lang, setLang } = useLanguage();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { country } = useCountry();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const items = buildTicker()[lang === 'ar' ? 'ar' : 'en'];

  return (
    <>
      {/* Thin top bar */}
      <div className="bg-foreground text-background text-[11px] sm:text-xs font-cairo">
        <div className="container mx-auto px-4 h-8 flex items-center justify-end gap-2">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <CountrySelector variant="bar" />
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="shrink-0 order-last">
            <img src={logoLight} alt="KFC Kuwait" className="h-7 w-auto object-contain dark:hidden" />
            <img src={logoDark} alt="KFC Kuwait" className="h-7 w-auto object-contain hidden dark:block" />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
              onClick={() => setOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <button
              type="button"
              aria-label={lang === 'ar' ? 'السلة' : 'Cart'}
              onClick={() => navigate('/cart')}
              className="relative h-10 px-4 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -end-1.5 min-w-5 h-5 px-1 rounded-full bg-foreground text-background text-[10px] font-black flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>

            <div className="flex items-center rounded-full border border-border overflow-hidden h-9">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 h-full text-xs font-extrabold font-cairo transition-colors ${
                  lang === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`px-3 h-full text-xs font-extrabold font-cairo transition-colors ${
                  lang === 'ar' ? 'bg-primary text-primary-foreground' : 'text-foreground'
                }`}
              >
                عربي
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Red ticker */}
      <div className="bg-primary text-primary-foreground overflow-hidden">
        <div className="flex whitespace-nowrap py-2 animate-[kfc-ticker_28s_linear_infinite]">
          {[...items, ...items].map((txt, i) => (
            <span key={i} className="mx-6 font-cairo font-extrabold text-xs sm:text-sm">
              {txt}
            </span>
          ))}
        </div>
      </div>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-foreground/60" onClick={() => setOpen(false)} />
          <nav className="relative bg-card w-[82%] max-w-xs h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <img src={logoLight} alt="KFC Kuwait" className="h-6 w-auto object-contain dark:hidden" />
              <img src={logoDark} alt="KFC Kuwait" className="h-6 w-auto object-contain hidden dark:block" />
              <button
                type="button"
                aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-muted"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                toggleTheme();
              }}
              className="w-full flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/50 px-4 py-3 mb-5 text-foreground hover:bg-muted transition-colors"
            >
              <span className="font-cairo font-bold text-sm">
                {theme === 'dark'
                  ? lang === 'ar' ? 'الوضع النهاري' : 'Light mode'
                  : lang === 'ar' ? 'الوضع الليلي' : 'Dark mode'}
              </span>
              <span className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center">
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-primary" />
                ) : (
                  <Moon className="w-5 h-5 text-primary" />
                )}
              </span>
            </button>

            <p className="font-cairo font-extrabold text-sm text-foreground mb-2">
              {lang === 'ar' ? 'قائمتنا' : 'Our menu'}
            </p>
            <ul className="space-y-1 mb-5">
              {menuLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm font-cairo text-muted-foreground hover:text-primary"
                  >
                    {lang === 'ar' ? l.ar : l.en}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="font-cairo font-extrabold text-sm text-foreground mb-2">
              {lang === 'ar' ? 'خدمة العملاء' : 'Customer service'}
            </p>
            <ul className="space-y-1">
              {serviceLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm font-cairo text-muted-foreground hover:text-primary"
                  >
                    {lang === 'ar' ? l.ar : l.en}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};

export default KfcHeader;
