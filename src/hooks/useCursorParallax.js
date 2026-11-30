import { useEffect } from 'react';

/**
 * Animasi interaktif kursor halus (smooth lerp via CSS variables tanpa re-render).
 */
export function useCursorParallax(containerRef) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const target = { mx: 0, my: 0, cx: 50, cy: 50, opacity: 0 };
    const current = { mx: 0, my: 0, cx: 50, cy: 50, opacity: 0 };
    let rafId = null;

    const renderFrame = () => {
      const ease = 0.075;
      current.mx += (target.mx - current.mx) * ease;
      current.my += (target.my - current.my) * ease;
      current.cx += (target.cx - current.cx) * ease;
      current.cy += (target.cy - current.cy) * ease;
      current.opacity += (target.opacity - current.opacity) * 0.09;

      el.style.setProperty('--mx', current.mx.toFixed(4));
      el.style.setProperty('--my', current.my.toFixed(4));
      el.style.setProperty('--cursor-x', `${current.cx.toFixed(2)}%`);
      el.style.setProperty('--cursor-y', `${current.cy.toFixed(2)}%`);
      el.style.setProperty('--cursor-opacity', current.opacity.toFixed(3));

      const settled =
        Math.abs(target.mx - current.mx) < 0.0005 &&
        Math.abs(target.my - current.my) < 0.0005 &&
        Math.abs(target.cx - current.cx) < 0.02 &&
        Math.abs(target.cy - current.cy) < 0.02 &&
        Math.abs(target.opacity - current.opacity) < 0.005;

      if (!settled) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      const normX = (e.clientX / width) * 2 - 1;
      const normY = (e.clientY / height) * 2 - 1;

      target.mx = Math.max(-1, Math.min(1, normX));
      target.my = Math.max(-1, Math.min(1, normY));
      target.cx = (e.clientX / width) * 100;
      target.cy = (e.clientY / height) * 100;
      target.opacity = 1;
      startLoop();
    };

    const handlePointerReset = () => {
      target.mx = 0;
      target.my = 0;
      target.opacity = 0;
      startLoop();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerReset);
    window.addEventListener('blur', handlePointerReset);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerReset);
      window.removeEventListener('blur', handlePointerReset);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [containerRef]);
}
