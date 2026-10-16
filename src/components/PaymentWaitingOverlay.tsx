import React from 'react';

interface PaymentWaitingOverlayProps {
  /** Visual theme: site card look, or the KNET gateway look */
  variant?: 'card' | 'knet';
  title: string;
  subtitle: string;
  /** Seconds remaining; when undefined the timer block is hidden */
  remainingTime?: number;
  /** Total seconds used for the progress bar */
  totalTime?: number;
  dir?: 'rtl' | 'ltr';
  fontFamily?: string;
}

/**
 * Full-screen "waiting for approval / verification" overlay shown on every
 * payment page that waits for an admin decision. Fully responsive: never
 * overflows small phone screens, scrolls if needed, and respects safe areas.
 */
const PaymentWaitingOverlay: React.FC<PaymentWaitingOverlayProps> = ({
  variant = 'card',
  title,
  subtitle,
  remainingTime,
  totalTime = 300,
  dir,
  fontFamily,
}) => {
  const isKnet = variant === 'knet';
  const accent = isKnet ? '#008B8B' : '#4caf50';
  const danger = isKnet ? '#cc0000' : '#f44336';
  const font = fontFamily ?? (isKnet ? 'Verdana, Geneva, sans-serif' : 'Cairo, sans-serif');
  const low = remainingTime !== undefined && remainingTime <= 30;

  return (
    <div
      dir={dir}
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom))',
        overflowY: 'auto',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          backgroundColor: isKnet ? '#fff' : 'hsl(var(--card))',
          borderRadius: '14px',
          padding: 'clamp(18px, 5vw, 26px) clamp(14px, 5vw, 22px)',
          textAlign: 'center',
          width: '100%',
          maxWidth: '340px',
          maxHeight: 'calc(100dvh - 32px)',
          overflowY: 'auto',
          boxSizing: 'border-box',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div
          style={{
            width: 'clamp(34px, 11vw, 44px)',
            height: 'clamp(34px, 11vw, 44px)',
            border: `3px solid ${isKnet ? '#ddd' : 'hsl(var(--muted))'}`,
            borderTopColor: accent,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 14px',
          }}
        />
        <h3
          style={{
            fontSize: 'clamp(13px, 3.8vw, 15px)',
            lineHeight: 1.5,
            fontWeight: 'bold',
            color: isKnet ? '#333' : 'hsl(var(--foreground))',
            fontFamily: font,
            margin: '0 0 6px',
            wordBreak: 'break-word',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 'clamp(11px, 3.2vw, 13px)',
            lineHeight: 1.6,
            color: isKnet ? '#888' : 'hsl(var(--muted-foreground))',
            fontFamily: font,
            margin: '0 0 12px',
            wordBreak: 'break-word',
          }}
        >
          {subtitle}
        </p>
        {remainingTime !== undefined && (
          <>
            <div
              style={{
                fontSize: 'clamp(17px, 5vw, 20px)',
                fontWeight: 'bold',
                fontFamily: 'monospace',
                color: low ? danger : accent,
              }}
            >
              {Math.floor(remainingTime / 60)}:{String(remainingTime % 60).padStart(2, '0')}
            </div>
            <div
              style={{
                width: '80%',
                height: '3px',
                borderRadius: '2px',
                backgroundColor: isKnet ? '#ddd' : 'hsl(var(--muted))',
                margin: '6px auto 0',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${Math.max(0, Math.min(100, (remainingTime / totalTime) * 100))}%`,
                  height: '100%',
                  borderRadius: '2px',
                  backgroundColor: low ? danger : accent,
                  transition: 'width 1s linear',
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentWaitingOverlay;
