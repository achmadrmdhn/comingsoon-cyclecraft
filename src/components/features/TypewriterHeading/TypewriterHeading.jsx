import { useEffect, useState } from 'react';

/**
 * Komponen Teks dengan Animasi Typewriter Looping (Tanpa Layout Shift)
 */
export function TypewriterHeading({ text }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeoutId;

    if (!isDeleting && visibleCount < text.length) {
      timeoutId = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, 85);
    } else if (!isDeleting && visibleCount === text.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 3400);
    } else if (isDeleting && visibleCount > 0) {
      timeoutId = setTimeout(() => {
        setVisibleCount((prev) => prev - 1);
      }, 42);
    } else if (isDeleting && visibleCount === 0) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
      }, 450);
    }

    return () => clearTimeout(timeoutId);
  }, [visibleCount, isDeleting, text]);

  return (
    <span className="relative inline-block" aria-label={text}>
      {/* Penjaga ruang tak terlihat agar ukuran & posisi teks tetap stabil */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
        <span className="inline-block w-[3px] ml-1" />
      </span>

      {/* Lapisan teks typewriter yang tampil di atasnya */}
      <span className="absolute inset-0 text-center" aria-hidden="true">
        <span
          className="bg-clip-text text-transparent animate-text-sheen"
          style={{
            backgroundImage:
              'linear-gradient(105deg, #144D1F 0%, #144D1F 35%, #3BAE2B 52%, #144D1F 70%, #144D1F 100%)',
          }}
        >
          {text.slice(0, visibleCount)}
        </span>
        <span className="inline-block w-[2.5px] sm:w-[3px] h-[0.86em] ml-1 align-[-0.08em] rounded-full bg-[#3BAE2B] animate-caret-blink" />
      </span>
    </span>
  );
}
