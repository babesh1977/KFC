import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const KEY = 'kfc-cookie-consent';

const CookieConsent = () => {
  const { lang, dir } = useLanguage();
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isAdmin) return;
    try {
      if (!localStorage.getItem(KEY)) {
        const t = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(t);
      }
    } catch { /* storage unavailable */ }
  }, [isAdmin]);

  const decide = (value: 'all' | 'essential') => {
    try { localStorage.setItem(KEY, value); } catch { /* noop */ }
    setOpen(false);
  };

  if (!open || isAdmin) return null;

  const isAr = lang === 'ar';

  return (
    <div
      dir={dir}
      role="dialog"
      aria-label={isAr ? 'إشعار ملفات الارتباط' : 'Cookie notice'}
      className="fixed inset-x-2 bottom-2 z-[60] sm:inset-x-auto sm:end-4 sm:max-w-md"
    >
      <div className="rounded-xl border border-border bg-card shadow-xl p-3.5">
        <div className="flex items-start gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 text-primary shrink-0">
            <Cookie className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-[13px] font-extrabold font-cairo text-foreground mb-1">
              {isAr ? 'نحترم خصوصيتك' : 'We respect your privacy'}
            </h2>
            <p className="text-[11px] text-muted-foreground font-cairo leading-snug">
              {isAr
                ? 'نستخدم ملفات ارتباط أساسية لتشغيل الموقع، وملفات قياس وإعلان لتحسين تجربتك وقياس أداء إعلاناتنا.'
                : 'We use essential cookies to run the site, plus analytics and advertising cookies to improve your experience and measure ad performance.'}{' '}
              <Link to="/legal/cookies" className="text-primary font-bold underline underline-offset-2">
                {isAr ? 'اعرف المزيد' : 'Learn more'}
              </Link>
            </p>
          </div>
        </div>
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={() => decide('all')}
            className="flex-1 h-9 rounded-md bg-primary text-primary-foreground text-[12px] font-cairo font-bold hover:opacity-90 transition"
          >
            {isAr ? 'قبول الكل' : 'Accept all'}
          </button>
          <button
            type="button"
            onClick={() => decide('essential')}
            className="flex-1 h-9 rounded-md border border-border bg-background text-foreground text-[12px] font-cairo font-bold hover:border-primary/40 transition"
          >
            {isAr ? 'الضروري فقط' : 'Essential only'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
