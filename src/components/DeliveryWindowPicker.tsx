import { useEffect } from 'react';
import { Clock, Truck, Store } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Label } from '@/components/ui/label';

export interface DeliverySlot {
  type: 'delivery' | 'pickup';
  minutes: 30 | 60;
}

interface Props {
  value: DeliverySlot | null;
  onChange: (slot: DeliverySlot) => void;
  fulfillment: 'delivery' | 'pickup';
}

const DeliveryWindowPicker = ({ value, onChange, fulfillment }: Props) => {
  const { lang } = useLanguage();
  const ar = lang === 'ar';

  // Auto-select the default timing for the current fulfillment mode
  useEffect(() => {
    if (value && value.type === fulfillment) return;
    if (fulfillment === 'delivery') {
      onChange({ type: 'delivery', minutes: 30 });
    } else {
      onChange({ type: 'pickup', minutes: 30 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fulfillment]);

  const isDelivery = fulfillment === 'delivery';

  return (
    <div className="space-y-4">
      {/* Delivery mode: fixed 30 minutes */}
      {isDelivery && (
        <div className="rounded-xl border-2 border-primary bg-primary/5 p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Truck className="w-5 h-5 text-primary" />
            <span className="font-cairo font-black text-foreground text-sm">
              {ar ? 'توصيل سريع' : 'Fast delivery'}
            </span>
          </div>
          <div className="font-cairo text-2xl font-black text-primary">
            {ar ? '30 دقيقة' : '30 minutes'}
          </div>
          <p className="text-[11px] text-muted-foreground font-cairo mt-1">
            {ar
              ? 'سيتم توصيل طلبك إلى عنوانك خلال 30 دقيقة'
              : 'Your order will be delivered to your address within 30 minutes'}
          </p>
        </div>
      )}

      {/* Pickup mode: choose 30 or 60 minutes */}
      {!isDelivery && (
        <div className="space-y-3">
          <Label className="font-cairo font-bold text-sm flex items-center gap-2">
            <Store className="w-4 h-4 text-primary" />
            {ar ? 'اختر وقت الاستلام من الفرع' : 'Choose branch pickup time'}
          </Label>
          <div className="grid grid-cols-2 gap-3">
            {[30, 60].map((minutes) => {
              const selected = value?.minutes === minutes;
              return (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => onChange({ type: 'pickup', minutes: minutes as 30 | 60 })}
                  className={`relative p-4 rounded-xl border-2 font-cairo text-center transition-all ${
                    selected
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-card hover:border-primary/40 text-foreground'
                  }`}
                >
                  <Clock className={`w-5 h-5 mx-auto mb-1 ${selected ? 'text-primary' : ''}`} />
                  <div className="font-black text-lg">{minutes}</div>
                  <div className="text-[11px] opacity-80">
                    {ar ? 'دقيقة' : 'minutes'}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-muted-foreground font-cairo">
            {ar
              ? 'سيُحضّر طلبك خلال الوقت المختار لتستلمه من الفرع'
              : 'Your order will be ready within the selected time for branch pickup'}
          </p>
        </div>
      )}
    </div>
  );
};

export default DeliveryWindowPicker;

/** Helper to format a slot for display */
export const formatSlot = (slot: DeliverySlot | null, lang: string): string => {
  if (!slot) return '';
  const ar = lang === 'ar';
  const minutesLabel = ar ? `${slot.minutes} دقيقة` : `${slot.minutes} minutes`;
  if (slot.type === 'delivery') {
    return ar ? `توصيل خلال ${minutesLabel}` : `Delivery within ${minutesLabel}`;
  }
  return ar ? `استلام من الفرع خلال ${minutesLabel}` : `Branch pickup within ${minutesLabel}`;
};
