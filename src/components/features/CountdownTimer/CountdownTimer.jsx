import { useEffect, useState } from 'react';
import { useCountdown } from '@/hooks/useCountdown';

/**
 * Komponen Digit Individu dengan Animasi Gulir Ke Atas (Roll-Up)
 */
function RollingDigit({ digit }) {
  const [display, setDisplay] = useState({ current: digit, prev: null, key: 0 });

  useEffect(() => {
    setDisplay((state) => {
      if (state.current === digit) return state;
      return {
        current: digit,
        prev: state.current,
        key: state.key + 1,
      };
    });
  }, [digit]);

  return (
    <span className="relative inline-flex items-center justify-center h-[1.18em] overflow-hidden align-middle">
      <span className="invisible select-none" aria-hidden="true">
        {display.current}
      </span>

      {display.prev !== null && (
        <span
          key={`out-${display.key}`}
          className="absolute inset-0 flex items-center justify-center animate-digit-out-up"
          aria-hidden="true"
        >
          {display.prev}
        </span>
      )}

      <span
        key={`in-${display.key}`}
        className={`absolute inset-0 flex items-center justify-center ${
          display.prev !== null ? 'animate-digit-in-up' : ''
        }`}
      >
        {display.current}
      </span>
    </span>
  );
}

/**
 * Komponen Satuan Waktu dengan Shape Liquid Glass ala iOS
 */
function CountdownUnit({ value, label, accentColor }) {
  const formatted = String(value).padStart(2, '0');
  const digits = formatted.split('');

  return (
    <div className="relative ios-glass-cell rounded-[1.25rem] sm:rounded-[1.5rem] flex flex-col items-center justify-center px-3 py-3.5 sm:px-5 sm:py-5 md:px-6 md:py-5 min-w-[4.5rem] sm:min-w-[6.25rem] md:min-w-[7rem] overflow-hidden">
      <span
        className="pointer-events-none absolute inset-x-2.5 top-0.5 h-1/3 rounded-full bg-gradient-to-b from-white/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="relative z-10 font-modern-num inline-flex items-center justify-center text-[1.75rem] sm:text-[2.75rem] md:text-[3.25rem] font-semibold tracking-[-0.04em] tabular-nums leading-none text-[#144D1F]"
        aria-label={`${formatted} ${label}`}
      >
        {digits.map((digit, index) => (
          <RollingDigit
            key={`${label}-pos-${digits.length - index}`}
            digit={digit}
          />
        ))}
      </div>
      <div className="relative z-10 mt-2 sm:mt-2.5 flex items-center gap-1.5">
        <span
          className="w-1.5 h-1.5 rounded-full shadow-[0_0_6px_currentColor]"
          style={{ backgroundColor: accentColor, color: accentColor }}
          aria-hidden="true"
        />
        <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#144D1F]/55">
          {label}
        </span>
      </div>
    </div>
  );
}

export function CountdownTimer({ targetTimestamp }) {
  const timeLeft = useCountdown(targetTimestamp);

  const countdownItems = [
    { key: 'days', label: 'Hari', value: timeLeft.days, accent: '#144D1F' },
    { key: 'hours', label: 'Jam', value: timeLeft.hours, accent: '#3BAE2B' },
    {
      key: 'minutes',
      label: 'Menit',
      value: timeLeft.minutes,
      accent: '#FFD23F',
    },
    {
      key: 'seconds',
      label: 'Detik',
      value: timeLeft.seconds,
      accent: '#FF9F2E',
    },
  ];

  if (timeLeft.isFinished) {
    return (
      <div className="ios-glass-pill px-6 py-3.5 rounded-full">
        <p className="text-sm sm:text-base font-semibold text-[#3BAE2B]">
          Kini telah resmi diluncurkan.
        </p>
      </div>
    );
  }

  return (
    <div className="relative ios-glass-dock p-2.5 sm:p-3.5 rounded-[1.85rem] sm:rounded-[2.25rem] inline-grid grid-cols-4 gap-2 sm:gap-3 overflow-hidden">
      <span
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
        aria-hidden="true"
      />
      {countdownItems.map((item) => (
        <CountdownUnit
          key={item.key}
          value={item.value}
          label={item.label}
          accentColor={item.accent}
        />
      ))}
    </div>
  );
}
