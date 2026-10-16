import { useEffect, useRef, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Props {
  show: boolean;
  onClose: () => void;
  variant?: 'card' | 'knet';
  autoCloseMs?: number;
  style?: React.CSSProperties;
}

const PaymentRejectionBanner = ({
  show,
  onClose,
  variant = 'card',
  autoCloseMs = 0,
  style,
}: Props) => {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(show);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisible(show);
    if (!show) return;
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    try { navigator.vibrate?.(200); } catch { /* ignore */ }
    if (autoCloseMs <= 0) return;
    const t = setTimeout(() => {
      setVisible(false);
      onClose();
    }, autoCloseMs);
    return () => clearTimeout(t);
  }, [show, autoCloseMs, onClose]);

  if (!visible) return null;

  const isKnet = variant === 'knet';
  const title = lang === 'ar'
    ? 'تم رفض العملية: المعلومات المدخلة غير صحيحة'
    : 'Declined: the information you entered is incorrect';
  const hint = lang === 'ar'
    ? 'يرجى مراجعة بياناتك وإعادة إدخالها بشكل صحيح ثم المحاولة مرة أخرى.'
    : 'Please review your details, re-enter them correctly and try again.';

  const containerStyle: React.CSSProperties = isKnet
    ? {
        padding: '10px 12px',
        borderRadius: '3px',
        backgroundColor: '#fff3f3',
        border: '1px solid #e60000',
      }
    : {
        padding: '12px 14px',
        borderRadius: '8px',
        backgroundColor: 'rgba(244,67,54,0.1)',
        border: '1px solid rgba(244,67,54,0.5)',
      };

  const color = isKnet ? '#cc0000' : '#f44336';
  const fontFamily = isKnet ? 'Verdana, Geneva, sans-serif' : 'Cairo, sans-serif';

  return (
    <div
      ref={ref}
      role="alert"
      aria-live="assertive"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '8px',
        animation: 'pulse-error 0.4s ease-out',
        ...containerStyle,
        ...style,
      }}
    >
      <AlertCircle size={18} color={color} style={{ flexShrink: 0, marginTop: '1px' }} />
      <div style={{ flex: 1, textAlign: lang === 'ar' ? 'right' : 'left' }}>
        <div style={{ fontSize: '13px', color, fontFamily, fontWeight: 'bold', lineHeight: 1.5 }}>
          {title}
        </div>
        <div style={{ fontSize: '11px', color, fontFamily, opacity: 0.9, marginTop: '3px', lineHeight: 1.5 }}>
          {hint}
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          setVisible(false);
          onClose();
        }}
        aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
        style={{
          background: 'transparent',
          border: 'none',
          padding: '2px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
          flexShrink: 0,
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
};

export default PaymentRejectionBanner;
