import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Loader2, LocateFixed, MapPin, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCountry } from '@/contexts/CountryContext';
import { Button } from '@/components/ui/button';

export interface PickedLocation {
  lat: number;
  lng: number;
  address: string;
}

const COUNTRY_CENTER: Record<string, [number, number]> = {
  KW: [29.3759, 47.9774],
  QA: [25.2854, 51.531],
  AE: [25.2048, 55.2708],
};

const pinIcon = L.divIcon({
  html: `<div style="background:hsl(var(--primary));width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(0,0,0,.35);border:2px solid #fff;">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(45deg)"><circle cx="12" cy="12" r="4"/></svg>
  </div>`,
  className: '',
  iconSize: [34, 34],
  iconAnchor: [17, 34],
});

interface Props {
  value: PickedLocation | null;
  onChange: (loc: PickedLocation | null) => void;
}

const AddressMapPicker = ({ value, onChange }: Props) => {
  const { lang } = useLanguage();
  const { code } = useCountry();
  const center = useMemo<[number, number]>(() => COUNTRY_CENTER[code] || COUNTRY_CENTER.KW, [code]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const reqRef = useRef(0);

  const [pos, setPos] = useState<[number, number] | null>(value ? [value.lat, value.lng] : null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  const resolve = useCallback(async (lat: number, lng: number) => {
    setPos([lat, lng]);
    setLoading(true);
    const id = ++reqRef.current;
    let address = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=${lang}`,
      );
      if (res.ok) {
        const j = await res.json();
        if (j?.display_name) address = j.display_name as string;
      }
    } catch {
      /* fall back to coordinates */
    }
    if (id !== reqRef.current) return;
    setLoading(false);
    onChange({ lat, lng, address });
  }, [lang, onChange]);

  const resolveRef = useRef(resolve);
  resolveRef.current = resolve;

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { center: pos || center, zoom: pos ? 16 : 11 });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);
    map.on('click', (e: L.LeafletMouseEvent) => resolveRef.current(e.latlng.lat, e.latlng.lng));
    mapRef.current = map;
    setTimeout(() => map.invalidateSize(), 200);
    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync marker + view with picked position
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!pos) {
      if (markerRef.current) { markerRef.current.remove(); markerRef.current = null; }
      return;
    }
    if (!markerRef.current) {
      const m = L.marker(pos, { icon: pinIcon, draggable: true }).addTo(map);
      m.on('dragend', () => {
        const ll = m.getLatLng();
        resolveRef.current(ll.lat, ll.lng);
      });
      markerRef.current = m;
    } else {
      markerRef.current.setLatLng(pos);
    }
    map.setView(pos, Math.max(map.getZoom(), 16), { animate: true });
  }, [pos]);

  const locateMe = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => { setLocating(false); resolve(p.coords.latitude, p.coords.longitude); },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return (
    <div className="space-y-2">
      <div className="relative rounded-2xl overflow-hidden border border-border/60 h-[260px] sm:h-[300px]">
        <div ref={containerRef} className="h-full w-full" />

        <Button
          type="button"
          size="sm"
          onClick={locateMe}
          className="absolute z-[400] bottom-3 end-3 rounded-full font-cairo text-[11px] font-bold shadow-lg"
        >
          {locating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LocateFixed className="w-3.5 h-3.5" />}
          {lang === 'ar' ? 'موقعي الحالي' : 'My location'}
        </Button>

        {!pos && (
          <div className="absolute z-[400] top-3 inset-x-3 rounded-xl bg-background/90 backdrop-blur px-3 py-2 text-[11px] font-cairo font-bold text-foreground text-center shadow pointer-events-none">
            {lang === 'ar'
              ? 'اضغط على الخريطة لتحديد موقع التوصيل، أو استخدم موقعي الحالي'
              : 'Tap the map to drop your delivery pin, or use my location'}
          </div>
        )}
      </div>

      <div className={`rounded-xl p-3 text-[11px] font-cairo flex items-start gap-2 ${pos ? 'bg-primary/5 border border-primary/30' : 'bg-muted/30 border border-border/50'}`}>
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin text-primary flex-shrink-0 mt-0.5" />
        ) : pos ? (
          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
        ) : (
          <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
        )}
        <div className="min-w-0">
          <p className="font-black text-foreground">
            {pos
              ? (lang === 'ar' ? 'موقع التوصيل المحدد' : 'Selected delivery location')
              : (lang === 'ar' ? 'لم يتم تحديد موقع بعد' : 'No location selected yet')}
          </p>
          <p className="text-muted-foreground break-words">
            {loading
              ? (lang === 'ar' ? 'جاري تحديد العنوان…' : 'Resolving address…')
              : value?.address || (lang === 'ar' ? 'حدد النقطة على الخريطة' : 'Drop a pin on the map')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddressMapPicker;
