import { FloatingEasterEgg } from './FloatingEasterEgg';

/**
 * Elemen 3D Sampah Organik: Sisa Apel & Daun Segar
 */
export function FloatingOrganicApple({
  sizeClass = 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.4rem] lg:h-[3.4rem]',
  opacityClass = 'opacity-80 sm:opacity-90',
}) {
  return (
    <FloatingEasterEgg
      floatClass="animate-float-slow"
      shapeClass="rounded-[1.75rem]"
      parallaxX={24}
      parallaxY={18}
      rotateFactor={4}
      opacityClass={opacityClass}
    >
      <svg
        viewBox="0 0 96 96"
        className={`${sizeClass} drop-shadow-[0_10px_14px_rgba(20,77,31,0.16)]`}
      >
        <defs>
          <radialGradient id="appleSkinTop" cx="35%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#A6F07E" />
            <stop offset="52%" stopColor="#3BAE2B" />
            <stop offset="100%" stopColor="#144D1F" />
          </radialGradient>
          <linearGradient id="appleCoreGrad" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="60%" stopColor="#F5E5C4" />
            <stop offset="100%" stopColor="#DCBF8C" />
          </linearGradient>
          <linearGradient id="appleLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7ED957" />
            <stop offset="100%" stopColor="#1E6B2B" />
          </linearGradient>
        </defs>
        <g transform="rotate(-12 48 48)">
          <path
            d="M47 26 C46 19, 49 14, 53 11"
            fill="none"
            stroke="#A86B3D"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M52 16 C61 10, 70 13, 71 21 C63 24, 55 22, 52 16 Z"
            fill="url(#appleLeafGrad)"
          />
          <path
            d="M54 17 C60 15, 65 16, 68 19"
            fill="none"
            stroke="#D9FFBE"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M34 32 C43 38, 43 60, 34 67 L62 67 C53 60, 53 38, 62 32 Z"
            fill="url(#appleCoreGrad)"
          />
          <path
            d="M51 34 C48 42, 48 56, 51 65 L59 65 C52 57, 52 41, 59 34 Z"
            fill="#C9A26B"
            opacity="0.28"
          />
          <ellipse
            cx="45"
            cy="48"
            rx="2.1"
            ry="3.6"
            transform="rotate(-10 45 48)"
            fill="#6E4223"
          />
          <ellipse
            cx="51"
            cy="51"
            rx="2.1"
            ry="3.6"
            transform="rotate(12 51 51)"
            fill="#6E4223"
          />
          <path
            d="M25 32 C25 22, 37 20, 48 24 C59 20, 71 22, 71 32 C71 36, 62 37, 48 36 C34 37, 25 36, 25 32 Z"
            fill="url(#appleSkinTop)"
          />
          <path
            d="M27 67 C27 76, 38 80, 48 77 C58 80, 69 76, 69 67 C69 63, 60 63, 48 64 C36 63, 27 63, 27 67 Z"
            fill="url(#appleSkinTop)"
          />
          <ellipse
            cx="36"
            cy="27"
            rx="6"
            ry="2.6"
            transform="rotate(-14 36 27)"
            fill="#FFFFFF"
            opacity="0.52"
          />
          <ellipse
            cx="37"
            cy="72"
            rx="5"
            ry="2.2"
            transform="rotate(12 37 72)"
            fill="#FFFFFF"
            opacity="0.35"
          />
        </g>
      </svg>
    </FloatingEasterEgg>
  );
}

/**
 * Elemen 3D Sampah Anorganik: Botol Plastik Transparan
 */
export function FloatingPlasticBottle({
  sizeClass = 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.4rem] lg:h-[3.4rem]',
  opacityClass = 'opacity-80 sm:opacity-90',
}) {
  return (
    <FloatingEasterEgg
      floatClass="animate-float-reverse"
      shapeClass="rounded-full"
      parallaxX={-20}
      parallaxY={22}
      rotateFactor={-3.5}
      opacityClass={opacityClass}
    >
      <svg
        viewBox="0 0 96 96"
        className={`${sizeClass} drop-shadow-[0_10px_14px_rgba(30,110,150,0.16)]`}
      >
        <defs>
          <linearGradient id="bottleGlass" x1="12%" y1="10%" x2="88%" y2="90%">
            <stop offset="0%" stopColor="#F0FBFF" />
            <stop offset="45%" stopColor="#BCEBFF" />
            <stop offset="100%" stopColor="#6CC4E8" />
          </linearGradient>
          <linearGradient id="bottleCap" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7ED957" />
            <stop offset="55%" stopColor="#3BAE2B" />
            <stop offset="100%" stopColor="#144D1F" />
          </linearGradient>
          <linearGradient id="bottleLabel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3BAE2B" />
            <stop offset="55%" stopColor="#7ED957" />
            <stop offset="100%" stopColor="#2A8522" />
          </linearGradient>
        </defs>
        <g transform="rotate(16 48 48)">
          <rect x="40" y="10" width="16" height="9" rx="3" fill="url(#bottleCap)" />
          <rect
            x="42"
            y="12"
            width="3"
            height="5"
            rx="1.5"
            fill="#FFFFFF"
            opacity="0.35"
          />
          <rect
            x="38.5"
            y="19"
            width="19"
            height="3.2"
            rx="1.6"
            fill="#2A8522"
            opacity="0.85"
          />
          <path
            d="M41 22 L55 22 L62 33 C64 36, 65 39, 65 43 L65 76 C65 81, 61 84, 56 84 L40 84 C35 84, 31 81, 31 76 L31 43 C31 39, 32 36, 34 33 Z"
            fill="url(#bottleGlass)"
          />
          <rect
            x="31"
            y="45"
            width="34"
            height="17"
            rx="2"
            fill="url(#bottleLabel)"
            opacity="0.92"
          />
          <rect
            x="36"
            y="51"
            width="14"
            height="2.4"
            rx="1.2"
            fill="#FFFFFF"
            opacity="0.65"
          />
          <rect
            x="36"
            y="55.5"
            width="9"
            height="2"
            rx="1"
            fill="#FFFFFF"
            opacity="0.4"
          />
          <path
            d="M33 68 Q48 70.5 63 68"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            opacity="0.55"
          />
          <path
            d="M33 74 Q48 76.5 63 74"
            fill="none"
            stroke="#53A8CC"
            strokeWidth="1.4"
            opacity="0.38"
          />
          <path
            d="M36 37 L36 77"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      </svg>
    </FloatingEasterEgg>
  );
}

/**
 * Elemen 3D Sampah Anorganik: Kertas Remas / Kraft
 */
export function FloatingPaperCrumple({
  sizeClass = 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.3rem] lg:h-[3.3rem]',
  opacityClass = 'opacity-80 sm:opacity-90',
}) {
  return (
    <FloatingEasterEgg
      floatClass="animate-float-reverse"
      shapeClass="rounded-full"
      parallaxX={-26}
      parallaxY={-16}
      rotateFactor={3}
      opacityClass={opacityClass}
    >
      <svg
        viewBox="0 0 96 96"
        className={`${sizeClass} drop-shadow-[0_10px_14px_rgba(168,107,61,0.16)]`}
      >
        <defs>
          <linearGradient id="paperLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="100%" stopColor="#F8E3B0" />
          </linearGradient>
          <linearGradient id="paperMid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D793" />
            <stop offset="100%" stopColor="#DCA963" />
          </linearGradient>
          <linearGradient id="paperShadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7A15B" />
            <stop offset="100%" stopColor="#A86B3D" />
          </linearGradient>
        </defs>
        <g transform="rotate(-10 48 48)">
          <path
            d="M27 28 L46 18 L67 25 L76 46 L68 68 L45 77 L24 67 L19 46 Z"
            fill="url(#paperMid)"
            stroke="#FFFDF7"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M27 28 L46 18 L52 38 L34 44 Z" fill="url(#paperLight)" />
          <path d="M46 18 L67 25 L62 43 L52 38 Z" fill="#FBEAC0" />
          <path d="M34 44 L52 38 L62 43 L50 58 L31 56 Z" fill="#FFF8E3" />
          <path d="M19 46 L34 44 L31 56 L24 67 Z" fill="#E9C27D" />
          <path
            d="M31 56 L50 58 L45 77 L24 67 Z"
            fill="url(#paperShadow)"
            opacity="0.85"
          />
          <path
            d="M50 58 L62 43 L76 46 L68 68 L45 77 Z"
            fill="#D59D57"
            opacity="0.9"
          />
          <path
            d="M34 44 L52 38 L62 43 M52 38 L50 58"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      </svg>
    </FloatingEasterEgg>
  );
}

/**
 * Elemen 3D Sampah Anorganik: Kaleng Logam
 */
export function FloatingMetalCan({
  sizeClass = 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.4rem] lg:h-[3.4rem]',
  opacityClass = 'opacity-80 sm:opacity-90',
}) {
  return (
    <FloatingEasterEgg
      floatClass="animate-float-slow"
      shapeClass="rounded-[1.75rem]"
      parallaxX={22}
      parallaxY={-20}
      rotateFactor={-4}
      opacityClass={opacityClass}
    >
      <svg
        viewBox="0 0 96 96"
        className={`${sizeClass} drop-shadow-[0_10px_16px_rgba(168,107,61,0.2)]`}
      >
        <defs>
          <linearGradient id="canBodyGrad" x1="10%" y1="20%" x2="90%" y2="85%">
            <stop offset="0%" stopColor="#FFE169" />
            <stop offset="48%" stopColor="#FF9F2E" />
            <stop offset="100%" stopColor="#B8621E" />
          </linearGradient>
          <linearGradient id="canMetalTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#DCE4EC" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>
        <g transform="rotate(18 48 48)">
          <path
            d="M28 28 L68 28 L68 72 C68 77, 59 80, 48 80 C37 80, 28 77, 28 72 Z"
            fill="url(#canBodyGrad)"
          />
          <path
            d="M28 45 Q48 51 68 45 L68 57 Q48 63 28 57 Z"
            fill="#FFF3C4"
            opacity="0.34"
          />
          <path
            d="M30 74 C35 78, 61 78, 66 74"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          <ellipse cx="48" cy="28" rx="20" ry="7.2" fill="url(#canMetalTop)" />
          <ellipse
            cx="48"
            cy="28"
            rx="16.5"
            ry="5.2"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1"
          />
          <ellipse
            cx="52"
            cy="28.2"
            rx="4.2"
            ry="2"
            fill="#475569"
            opacity="0.78"
          />
          <rect
            x="42"
            y="26.5"
            width="7"
            height="3.2"
            rx="1.6"
            fill="#F8FAFC"
            stroke="#94A3B8"
            strokeWidth="0.9"
          />
          <rect
            x="33.5"
            y="34"
            width="4.5"
            height="37"
            rx="2.2"
            fill="#FFFFFF"
            opacity="0.42"
          />
        </g>
      </svg>
    </FloatingEasterEgg>
  );
}
