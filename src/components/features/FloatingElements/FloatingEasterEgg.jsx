/**
 * Pembungkus Elemen 3D Melayang dalam Wadah Liquid Glass ala iOS Terbaru (Non-Interaktif)
 */
export function FloatingEasterEgg({
  floatClass,
  shapeClass = 'rounded-[1.75rem]',
  parallaxX = 20,
  parallaxY = 16,
  rotateFactor = 3,
  opacityClass = 'opacity-80 sm:opacity-90',
  children,
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${opacityClass} parallax-layer`}
      style={{
        '--px': `${parallaxX}px`,
        '--py': `${parallaxY}px`,
        '--pr': `${rotateFactor}deg`,
      }}
    >
      <div className={floatClass}>
        <div
          className={`relative ios-glass-orb ${shapeClass} p-3 sm:p-3.5 lg:p-4 flex items-center justify-center overflow-hidden`}
        >
          {/* Kilau Specular Halus Khas Liquid Glass iOS */}
          <span
            className="pointer-events-none absolute inset-x-3 top-1 h-[38%] rounded-full bg-gradient-to-b from-white/75 to-white/0 blur-[1px]"
            aria-hidden="true"
          />
          <div className="relative z-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
