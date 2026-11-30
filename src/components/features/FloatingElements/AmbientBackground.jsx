import {
  FloatingMetalCan,
  FloatingOrganicApple,
  FloatingPaperCrumple,
  FloatingPlasticBottle,
} from './FloatingWasteIcons';

/**
 * Latar belakang cahaya ambient + aurora paralaks + 4 elemen 3D melayang.
 */
export function AmbientBackground({ variant = 'home' }) {
  const isNotFound = variant === 'notfound';
  const iconSizeClass = isNotFound
    ? 'w-9 h-9 sm:w-12 sm:h-12 lg:w-[3.3rem] lg:h-[3.3rem]'
    : 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.4rem] lg:h-[3.4rem]';
  const paperSizeClass = isNotFound
    ? 'w-9 h-9 sm:w-12 sm:h-12 lg:w-[3.2rem] lg:h-[3.2rem]'
    : 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[3.3rem] lg:h-[3.3rem]';
  const opacityClass = isNotFound
    ? 'opacity-75 sm:opacity-90'
    : 'opacity-80 sm:opacity-90';

  return (
    <>
      {/* Cahaya Ambient Interaktif Mengikuti Kursor (Efek Refraksi di Balik Liquid Glass) */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          opacity: 'var(--cursor-opacity, 0)',
          background:
            'radial-gradient(540px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), rgba(126, 217, 87, 0.18) 0%, rgba(255, 210, 63, 0.1) 36%, rgba(255, 255, 255, 0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Latar Belakang Cahaya Lembut Looping + Paralaks Halus Mengikuti Kursor */}
      <div
        className="pointer-events-none absolute -top-36 -left-28 parallax-layer"
        style={{ '--px': '-28px', '--py': '-20px', '--pr': '0deg' }}
        aria-hidden="true"
      >
        <div
          className="w-[26rem] h-[26rem] sm:w-[44rem] sm:h-[44rem] rounded-full opacity-[0.26] blur-3xl animate-aurora-a"
          style={{
            background:
              'radial-gradient(circle, #7ED957 0%, rgba(126,217,87,0) 70%)',
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute -bottom-40 -right-28 parallax-layer"
        style={{ '--px': '30px', '--py': '22px', '--pr': '0deg' }}
        aria-hidden="true"
      >
        <div
          className="w-[28rem] h-[28rem] sm:w-[46rem] sm:h-[46rem] rounded-full opacity-[0.28] blur-3xl animate-aurora-b"
          style={{
            background:
              'radial-gradient(circle, #FFD23F 0%, rgba(255,210,63,0) 72%)',
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div
          className="parallax-layer"
          style={{ '--px': '18px', '--py': '-16px', '--pr': '0deg' }}
        >
          <div
            className="w-[24rem] h-[24rem] sm:w-[36rem] sm:h-[36rem] rounded-full opacity-[0.14] blur-3xl animate-aurora-c"
            style={{
              background:
                'radial-gradient(circle, #3BAE2B 0%, rgba(255,159,46,0.22) 48%, rgba(255,159,46,0) 75%)',
            }}
          />
        </div>
      </div>

      {/* Elemen 3D Sampah Organik & Anorganik dalam Shape Liquid Glass iOS */}
      <div
        className={
          isNotFound
            ? 'pointer-events-none absolute top-10 left-4 sm:top-16 sm:left-[8%] lg:left-[12%] z-10'
            : 'pointer-events-none absolute top-12 left-4 sm:top-16 sm:left-[9%] lg:left-[13%] z-10'
        }
      >
        <FloatingOrganicApple
          sizeClass={iconSizeClass}
          opacityClass={opacityClass}
        />
      </div>
      <div
        className={
          isNotFound
            ? 'pointer-events-none hidden sm:block absolute bottom-14 left-[7%] lg:left-[11%] z-10'
            : 'pointer-events-none hidden sm:block absolute bottom-14 left-[8%] lg:left-[11%] z-10'
        }
      >
        <FloatingPlasticBottle
          sizeClass={iconSizeClass}
          opacityClass={opacityClass}
        />
      </div>
      <div
        className={
          isNotFound
            ? 'pointer-events-none hidden md:block absolute top-20 right-[8%] lg:right-[12%] z-10'
            : 'pointer-events-none hidden md:block absolute top-20 right-[9%] lg:right-[13%] z-10'
        }
      >
        <FloatingPaperCrumple
          sizeClass={paperSizeClass}
          opacityClass={opacityClass}
        />
      </div>
      <div
        className={
          isNotFound
            ? 'pointer-events-none absolute bottom-10 right-4 sm:bottom-14 sm:right-[7%] lg:right-[11%] z-10'
            : 'pointer-events-none absolute bottom-10 right-4 sm:bottom-14 sm:right-[8%] lg:right-[12%] z-10'
        }
      >
        <FloatingMetalCan
          sizeClass={iconSizeClass}
          opacityClass={opacityClass}
        />
      </div>
    </>
  );
}
