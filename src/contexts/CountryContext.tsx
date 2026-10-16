import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { COUNTRIES, COUNTRY_LIST, type CountryCode, type CountryConfig } from '@/data/countries';
import { getCountryCode, setCountryCode, subscribeCountry, formatMoney, formatAmount, convertPrice, currencyLabel, resolveCountryByGeo } from '@/lib/money';
import { useLanguage } from '@/contexts/LanguageContext';

interface CountryContextValue {
  code: CountryCode;
  country: CountryConfig;
  countries: CountryConfig[];
  setCountry: (code: CountryCode) => void;
  /** Format a base (KWD) amount into local currency with suffix */
  fmt: (kwd: number | string | null | undefined) => string;
  /** Format a base (KWD) amount without currency suffix */
  amount: (kwd: number | string | null | undefined) => string;
  convert: (kwd: number | string) => number;
  currency: string;
}

const CountryContext = createContext<CountryContextValue | undefined>(undefined);

export function CountryProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const [code, setCode] = useState<CountryCode>(() => getCountryCode());

  useEffect(() => {
    const unsub = subscribeCountry(setCode);
    // Detect the visitor's real country (IP geo) unless they already picked one.
    void resolveCountryByGeo();
    return () => {
      unsub();
    };
  }, []);



  const value = useMemo<CountryContextValue>(
    () => ({
      code,
      country: COUNTRIES[code],
      countries: COUNTRY_LIST,
      setCountry: setCountryCode,
      fmt: (v) => formatMoney(v, lang, code),
      amount: (v) => formatAmount(v, code),
      convert: (v) => convertPrice(v, code),
      currency: currencyLabel(lang, code),
    }),
    [code, lang],
  );

  return <CountryContext.Provider value={value}>{children}</CountryContext.Provider>;
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) throw new Error('useCountry must be used within CountryProvider');
  return ctx;
}
