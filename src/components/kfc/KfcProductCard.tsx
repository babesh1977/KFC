import { useState } from 'react';
import { formatAmount as fmtAmount, currencyLabel } from '@/lib/money';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { DbProduct } from '@/hooks/useStore';
import { getPrepGroupsForProduct, getMissingRequiredGroups } from '@/lib/preparations';

const toArabicDigits = (v: string) =>
  v.replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

interface Props {
  product: DbProduct;
  badge?: string;
}

const KfcProductCard = ({ product, badge }: Props) => {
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
    <article className="relative bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      {/* Badges */}
      {save > 0 && old && (
        <span className="absolute top-3 start-3 z-10 rounded-lg bg-destructive text-primary-foreground text-[11px] font-extrabold px-2.5 py-1 font-cairo backdrop-blur">
          {lang === 'ar'
            ? `خصم ${toArabicDigits(String(Math.round((save / old) * 100)))}٪`
            : `${Math.round((save / old) * 100)}% OFF`}
        </span>
      )}
      {badge && (
        <span className="absolute top-3 end-3 z-10 rounded-lg bg-primary text-primary-foreground text-[11px] font-extrabold px-2.5 py-1 font-cairo">
          {badge}
        </span>
      )}

      <Link to={`/product/${product.id}`} className="block bg-muted/40">
        <img
          src={product.image_url || '/placeholder.svg'}
          alt={name}
          loading="lazy"
          className="w-full aspect-[16/10] object-cover"
        />
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-cairo font-extrabold text-lg text-foreground leading-snug">{name}</h3>
        </Link>
        {desc && (
          <p className="mt-1.5 text-sm text-muted-foreground font-cairo leading-relaxed line-clamp-2">{desc}</p>
        )}

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-cairo font-extrabold text-xl text-primary tabular-nums">
            {fmtAmount(price)} {kwd}
          </span>
          {old && old > price && (
            <span className="text-sm text-muted-foreground/70 line-through tabular-nums">
              {fmtAmount(old)} {kwd}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 flex flex-col gap-2">
          {/* Quantity stepper */}
          <div className="flex items-center justify-between rounded-xl border border-border h-11 px-3">
            <span className="text-sm text-muted-foreground font-cairo">
              {lang === 'ar' ? 'الكمية' : 'Quantity'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={lang === 'ar' ? 'إنقاص' : 'Decrease'}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center font-extrabold tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label={lang === 'ar' ? 'زيادة' : 'Increase'}
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Prominent add to cart */}
          <button
            type="button"
            onClick={() => (needsOptions ? navigate(`/product/${product.id}`) : addItem(product, qty))}
            className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-cairo font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/35 active:scale-[0.98] transition-all"
          >
            <ShoppingBag className="w-5 h-5" />
            {needsOptions
              ? (lang === 'ar' ? 'اختر الخيارات' : 'Choose Options')
              : (lang === 'ar' ? 'أضف إلى السلة' : 'Add to Cart')}
          </button>
        </div>
      </div>
    </article>
  );
};

export default KfcProductCard;
