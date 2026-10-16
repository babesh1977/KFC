import { COUNTRIES, DEFAULT_COUNTRY, type CountryCode, type CountryConfig } from '@/data/countries';

const STORAGE_KEY = 'kfc-country';

const listeners = new Set<(code: CountryCode) => void>();

function readStored(): CountryCode | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v && v in COUNTRIES) return v as CountryCode;
  } catch {
    /* ignore */
  }
  return null;
}

/** Best-effort guess from the visitor's locale / timezone. */
export function detectCountry(): CountryCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/Qatar/i.test(tz)) return 'QA';
    if (/Dubai|Abu_Dhabi/i.test(tz)) return 'AE';
    if (/Kuwait/i.test(tz)) return 'KW';
    if (/Bahrain/i.test(tz)) return 'BH';
    const locales = [navigator.language, ...(navigator.languages || [])].join(',');
    if (/-QA\b/i.test(locales)) return 'QA';
    if (/-AE\b/i.test(locales)) return 'AE';
    if (/-KW\b/i.test(locales)) return 'KW';
    if (/-BH\b/i.test(locales)) return 'BH';
  } catch {
    /* ignore */
  }
  return DEFAULT_COUNTRY;
}

let current: CountryCode = readStored() ?? detectCountry();
/** True when the visitor picked a country manually (stored choice wins over geo). */
let manual = readStored() !== null;

export function getCountryCode(): CountryCode {
  return current;
}

export function getCountry(): CountryConfig {
  return COUNTRIES[current];
}

function applyCountry(code: CountryCode) {
  if (!(code in COUNTRIES) || code === current) return;
  current = code;
  listeners.forEach((l) => l(code));
}

export function setCountryCode(code: CountryCode) {
  if (!(code in COUNTRIES)) return;
  manual = true;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* ignore */
  }
  applyCountry(code);
}

let geoStarted = false;

/**
 * Resolve the visitor's real country by IP (geo-location) and apply it,
 * unless the visitor already chose a country manually.
 */
export async function resolveCountryByGeo(): Promise<CountryCode> {
  if (geoStarted || manual) return current;
  geoStarted = true;
  const endpoints = ['https://ipapi.co/json/', 'https://ipwho.is/'];
  for (const url of endpoints) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const data = await res.json();
      const cc = String(data?.country_code || data?.country || '').toUpperCase();
      if (cc && cc in COUNTRIES) {
        if (!manual) applyCountry(cc as CountryCode);
        return current;
      }
      // Visitor outside supported countries: keep locale/timezone guess.
      if (cc) return current;
    } catch {
      /* try next provider */
    }
  }
  return current;
}

export function subscribeCountry(fn: (code: CountryCode) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}


/** Convert a base price (stored in KWD) to the active country's currency. */
export function convertPrice(kwd: number | string, code: CountryCode = current): number {
  const c = COUNTRIES[code];
  const value = Number(kwd) * c.rateFromKwd;
  return Number(value.toFixed(c.decimals));
}

export function currencyLabel(lang: string, code: CountryCode = current): string {
  const c = COUNTRIES[code];
  return lang === 'ar' ? c.currencyAr : c.currencyEn;
}

/** Format a base (KWD) amount into the active country's currency, e.g. "12.50 AED". */
export function formatMoney(kwd: number | string | null | undefined, lang = 'ar', code: CountryCode = current): string {
  const c = COUNTRIES[code];
  const amount = convertPrice(Number(kwd) || 0, code);
  return `${amount.toFixed(c.decimals)} ${lang === 'ar' ? c.currencyAr : c.currencyEn}`;
}

/** Number only, no currency suffix. */
export function formatAmount(kwd: number | string | null | undefined, code: CountryCode = current): string {
  const c = COUNTRIES[code];
  return convertPrice(Number(kwd) || 0, code).toFixed(c.decimals);
}
