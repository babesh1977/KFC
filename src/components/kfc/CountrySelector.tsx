import { useCountry } from '@/contexts/CountryContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CountryCode, CountryConfig } from '@/data/countries';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';


interface Props {
  /** Compact variant for the dark top bar */
  variant?: 'bar' | 'default';
}

const CountrySelector = ({ variant = 'default' }: Props) => {
  const { lang } = useLanguage();
  const { code, country, countries, setCountry } = useCountry();
  const ar = lang === 'ar';

  const pick = (next: CountryCode) => {
    if (next === code) return;
    setCountry(next);
    // Prices, fees, areas and branches are country-scoped: reload so every
    // screen (cart, checkout, payment) picks up the new country consistently.
    window.location.reload();
  };

  const trigger =
    variant === 'bar' ? (
      <button
        type="button"
        aria-label={ar ? 'اختر الدولة' : 'Select country'}
        className="flex items-center gap-1 font-cairo hover:opacity-80 transition-opacity"
      >
        <span aria-hidden className="text-[10px] font-black opacity-70">{country.code}</span>
        <span>{ar ? country.nameAr : country.nameEn}</span>
        <ChevronDown className="w-3 h-3" />
      </button>
    ) : (
      <button
        type="button"
        aria-label={ar ? 'اختر الدولة' : 'Select country'}
        className="h-9 px-3 flex items-center gap-1.5 rounded-full border border-border text-xs font-extrabold font-cairo text-foreground hover:bg-muted transition-colors"
      >
        <span aria-hidden className="text-[10px] font-black opacity-70">{country.code}</span>
        <span>{ar ? country.nameAr : country.nameEn}</span>
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
    );

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = useMemo<CountryConfig[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.nameAr.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.currencyAr.toLowerCase().includes(q) ||
        c.currencyEn.toLowerCase().includes(q),
    );
  }, [countries, query]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56 font-cairo p-2">
        <div className="relative mb-2">
          <Search className="absolute start-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ar ? 'ابحث عن دولة...' : 'Search country...'}
            className="w-full h-8 ps-8 pe-7 rounded-md bg-muted text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            onClick={(e) => e.stopPropagation()}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute end-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={ar ? 'مسح البحث' : 'Clear search'}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="max-h-60 overflow-y-auto">
          {filtered.map((c) => (
            <DropdownMenuItem
              key={c.code}
              onClick={() => {
                pick(c.code);
                setQuery('');
              }}
              className="gap-2 cursor-pointer"
            >
              <span aria-hidden className="text-[10px] font-black opacity-70">{c.code}</span>
              <span className="flex-1">{ar ? c.nameAr : c.nameEn}</span>
              <span className="text-[11px] text-muted-foreground">{ar ? c.currencyAr : c.currencyEn}</span>
              {c.code === code && <Check className="w-3.5 h-3.5 text-primary" />}
            </DropdownMenuItem>
          ))}
          {filtered.length === 0 && (
            <div className="px-2 py-3 text-xs text-center text-muted-foreground">
              {ar ? 'لا توجد نتائج' : 'No countries found'}
            </div>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CountrySelector;

