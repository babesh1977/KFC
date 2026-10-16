import { forwardRef, useState } from 'react';
import { formatAmount as fmtAmount, currencyLabel } from '@/lib/money';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { DbProduct } from '@/hooks/useStore';
import { getPrepGroupsForProduct, getMissingRequiredGroups } from '@/lib/preparations';

const toArabicDigits = (v: string) => v.replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

interface Props {
  product: DbProduct & { badge?: string | null };
}

/** Product card matching the KFC Kuwait storefront home layout. */
const KfcHomeProductCard = forwardRef<HTMLElement, Props>(({ product }, ref) => {
  const { lang } = useLanguage();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const needsOptions = getMissingRequiredGroups(getPrepGroupsForProduct(product, product.category?.slug), []).length > 0;

  const name = lang === 'ar' ? product.name_ar : product.name_en;
  const desc = lang === 'ar' ? product.description_ar : product.description_en;
  const price = Number(product.price);
  const old = product.old_price ? Number(product.old_price) : null;
  const save = old && old > price ? old - price : 0;
  const kwd = currencyLabel(lang);

  return (
    <article ref={ref} className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      {save > 0 && old && (
        <span className="absolute end-3 top-3 z-10 rounded-full bg-destructive px-3 py-1 text-[11px] font-bold font-cairo text-primary-foreground">
          {lang === 'ar'
            ? `خصم ${toArabicDigits(String(Math.round((save / old) * 100)))}٪`
            : `${Math.round((save / old) * 100)}% OFF`}
        </span>
      )}
      {product.badge === 'best' && (
        <span className="absolute start-3 top-3 z-10 rounded-full bg-foreground px-3 py-1 text-[11px] font-bold font-cairo text-background">
          {lang === 'ar' ? 'الأكثر طلباً' : 'Best seller'}
        </span>
      )}
      {product.badge === 'popular' && (
        <span className="absolute start-3 top-3 z-10 rounded-full bg-foreground px-3 py-1 text-[11px] font-bold font-cairo text-background">
          {lang === 'ar' ? 'الأشهر' : 'Popular'}
        </span>
      )}


      <Link to={`/product/${product.id}`} className="overflow-hidden bg-muted">
        <img
          src={product.image_url || '/placeholder.svg'}
          alt={name}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-base font-extrabold font-cairo text-foreground">{name}</h3>
        </Link>
        {desc && (
          <p className="line-clamp-2 flex-1 text-xs leading-relaxed font-cairo text-muted-foreground">{desc}</p>
        )}

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-black font-cairo text-primary tabular-nums">
            {fmtAmount(price)} {kwd}
          </span>
          {old && old > price && (
            <span className="text-xs text-muted-foreground line-through tabular-nums">
              {fmtAmount(old)} {kwd}
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-border p-1">
            <button
              type="button"
              aria-label={lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid size-7 place-items-center rounded-full hover:bg-muted"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-black tabular-nums">{qty}</span>
            <button
              type="button"
              aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
              onClick={() => setQty((q) => q + 1)}
              className="grid size-7 place-items-center rounded-full hover:bg-muted"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => (needsOptions ? navigate(`/product/${product.id}`) : addItem(product, qty))}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 text-sm font-bold font-cairo text-primary-foreground shadow transition-colors hover:bg-primary/90 active:scale-[0.98]"
          >
            <ShoppingBag className="size-4" />
            {needsOptions
              ? (lang === 'ar' ? 'اختر الخيارات' : 'Choose options')
              : (lang === 'ar' ? 'أضف للسلة' : 'Add to cart')}
          </button>
        </div>
      </div>
    </article>
  );
});

KfcHomeProductCard.displayName = 'KfcHomeProductCard';

export default KfcHomeProductCard;
