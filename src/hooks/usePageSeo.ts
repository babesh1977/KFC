import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCountry } from '@/contexts/CountryContext';

const ensureMeta = (selector: string, attr: string, value: string, content: string) => {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const ensureLink = (rel: string, href: string) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
};

/**
 * Sets a unique, country-aware page title + description/canonical/OG tags.
 * `titleAr` / `titleEn` are the page name only — the brand suffix is added here.
 */
export function usePageSeo(titleAr: string, titleEn: string, descAr?: string, descEn?: string) {
  const { lang } = useLanguage();
  const { country } = useCountry();
  const isAr = lang === 'ar';

  useEffect(() => {
    const brand = isAr ? `دجاج كنتاكي ${country.nameAr}` : `KFC ${country.nameEn}`;
    const title = `${isAr ? titleAr : titleEn} | ${brand}`.slice(0, 60);
    const desc = ((isAr ? descAr : descEn) || '').slice(0, 160);
    const canonical = window.location.href.split('?')[0];

    document.title = title;
    if (desc) ensureMeta('meta[name="description"]', 'name', 'description', desc);
    ensureMeta('meta[property="og:title"]', 'property', 'og:title', title);
    if (desc) ensureMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    ensureMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    ensureMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    ensureMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');
    ensureMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    if (desc) ensureMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
    ensureLink('canonical', canonical);
  }, [isAr, country, titleAr, titleEn, descAr, descEn]);
}

export default usePageSeo;
