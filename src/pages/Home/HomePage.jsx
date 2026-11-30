import { useRef } from 'react';
import { CountdownTimer } from '@/components/features/CountdownTimer/CountdownTimer';
import { AmbientBackground } from '@/components/features/FloatingElements/AmbientBackground';
import { TypewriterHeading } from '@/components/features/TypewriterHeading/TypewriterHeading';
import { useCursorParallax } from '@/hooks/useCursorParallax';
import { TARGET_LAUNCH_TIMESTAMP } from '@/utils/constants';

export function HomePage() {
  const containerRef = useRef(null);

  useCursorParallax(containerRef);

  return (
    <div
      ref={containerRef}
      className="font-modern-sans relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-[#F6FAF5] text-[#144D1F] selection:bg-[#7ED957]/25 selection:text-[#144D1F]"
    >
      <AmbientBackground variant="home" />

      {/* Konten Utama Terpusat & Lega */}
      <main className="relative z-20 flex flex-col items-center justify-center text-center px-5 sm:px-10 py-14 max-w-4xl mx-auto w-full">
        {/* Badge Status Coming Soon - Liquid Glass ala iOS */}
        <div className="ios-glass-pill inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-7 sm:mb-8 animate-fade-soft">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7ED957] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3BAE2B]" />
          </span>
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#144D1F]/80">
            Coming Soon
          </span>
        </div>

        {/* Eyebrow */}
        <p
          className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#A86B3D] mb-3 animate-fade-soft"
          style={{ animationDelay: '80ms' }}
        >
          Kami Sedang
        </p>

        {/* Judul Utama dengan Tipografi Sans-Serif Modern */}
        <h1
          className="text-[2.25rem] sm:text-5xl md:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.1] animate-fade-soft"
          style={{ animationDelay: '160ms' }}
        >
          <TypewriterHeading text="Merangkai Sesuatu yang Baru." />
        </h1>

        {/* Subjudul Ringkas */}
        <p
          className="mt-5 text-sm sm:text-base text-[#144D1F]/58 leading-relaxed max-w-lg font-normal tracking-[-0.01em] animate-fade-soft"
          style={{ animationDelay: '240ms' }}
        >
          Sedang dalam sentuhan akhir. Segera hadir untuk kamu.
        </p>

        {/* Countdown Timer dalam Dock Liquid Glass ala iOS */}
        <div
          className="mt-11 sm:mt-14 w-full flex justify-center animate-fade-soft"
          style={{ animationDelay: '320ms' }}
          aria-label="Hitung mundur peluncuran website"
        >
          <CountdownTimer targetTimestamp={TARGET_LAUNCH_TIMESTAMP} />
        </div>
      </main>
    </div>
  );
}
