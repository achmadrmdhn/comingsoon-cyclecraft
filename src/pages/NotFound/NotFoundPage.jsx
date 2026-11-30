import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Home } from 'lucide-react';
import { AmbientBackground } from '@/components/features/FloatingElements/AmbientBackground';
import { Illustration404Stage } from '@/components/features/Illustration404/Illustration404Stage';
import { useCursorParallax } from '@/hooks/useCursorParallax';

export function NotFoundPage() {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [navNotice, setNavNotice] = useState(null);
  const redirectTimerRef = useRef(null);

  useCursorParallax(containerRef);

  // Hapus notifikasi singkat dan bersihkan timer navigasi saat unmount
  useEffect(() => {
    if (!navNotice) return;
    const timer = setTimeout(() => setNavNotice(null), 2600);
    return () => clearTimeout(timer);
  }, [navNotice]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleGoHome = () => {
    setNavNotice('Mengarahkan kembali ke beranda...');
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
    redirectTimerRef.current = setTimeout(() => {
      navigate('/');
    }, 450);
  };

  return (
    <div
      ref={containerRef}
      className="font-modern-sans relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-[#F6FAF5] text-[#144D1F] selection:bg-[#7ED957]/25 selection:text-[#144D1F]"
    >
      <AmbientBackground variant="notfound" />

      {/* Konten Utama Terpusat & Lega */}
      <main className="relative z-20 flex flex-col items-center justify-center text-center px-5 sm:px-10 py-12 max-w-3xl mx-auto w-full">
        {/* Badge Status Error 404 - Liquid Glass ala iOS */}
        <div className="ios-glass-pill inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-6 sm:mb-7 animate-fade-soft">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD23F] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9F2E]" />
          </span>
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#144D1F]/80">
            Error 404
          </span>
        </div>

        {/* Ilustrasi Utama 404 dalam Portal Liquid Glass */}
        <div className="animate-fade-soft" style={{ animationDelay: '90ms' }}>
          <Illustration404Stage />
        </div>

        {/* Eyebrow */}
        <p
          className="mt-6 sm:mt-7 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#A86B3D] animate-fade-soft"
          style={{ animationDelay: '160ms' }}
        >
          Ups, Kamu Sedikit Tersesat
        </p>

        {/* Judul Utama */}
        <h1
          className="mt-2.5 text-[1.9rem] sm:text-[2.65rem] md:text-[3.1rem] font-bold tracking-[-0.035em] leading-[1.14] animate-fade-soft"
          style={{ animationDelay: '220ms' }}
        >
          <span
            className="bg-clip-text text-transparent animate-text-sheen"
            style={{
              backgroundImage:
                'linear-gradient(105deg, #144D1F 0%, #144D1F 35%, #3BAE2B 52%, #144D1F 70%, #144D1F 100%)',
            }}
          >
            Halaman Tidak Ditemukan.
          </span>
        </h1>

        {/* Subjudul Natural & Ringkas */}
        <p
          className="mt-4 text-sm sm:text-base text-[#144D1F]/60 leading-relaxed max-w-md font-normal tracking-[-0.01em] animate-fade-soft"
          style={{ animationDelay: '280ms' }}
        >
          Sepertinya tautan yang kamu tuju sudah berpindah atau tidak lagi
          tersedia. Mari kembali ke jalur yang tepat.
        </p>

        {/* Tombol Navigasi bergaya Pill iOS */}
        <div
          className="mt-8 sm:mt-10 flex items-center justify-center w-full sm:w-auto animate-fade-soft"
          style={{ animationDelay: '340ms' }}
        >
          <button
            type="button"
            onClick={handleGoHome}
            className="ios-primary-btn group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-semibold text-white tracking-[-0.01em] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#7ED957] transition-transform duration-300 group-hover:scale-110" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        {/* Umpan Balik Ringan Saat Tombol Diklik (Tanpa Alert) */}
        <div className="h-9 mt-4 flex items-center justify-center">
          {navNotice && (
            <div
              role="status"
              aria-live="polite"
              className="ios-glass-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-[#144D1F]/80 animate-fade-soft"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#3BAE2B]" />
              <span>{navNotice}</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
