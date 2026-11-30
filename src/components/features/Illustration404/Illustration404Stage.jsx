/**
 * Ilustrasi Utama 404 dalam Portal Liquid Glass iOS:
 * Angka "4" di kiri & kanan mengapit angka "0" berbentuk lensa kaca berisi
 * diorama bukit hijau mungil, papan petunjuk kayu tersesat (?), pesawat kertas,
 * tunas daun kecil, dan kaca pembesar 3D yang mencari dengan animasi halus.
 */
export function Illustration404Stage() {
  return (
    <div
      className="relative flex items-center justify-center select-none my-2 sm:my-3"
      aria-label="Ilustrasi 404 Halaman Tidak Ditemukan"
    >
      {/* Wadah Dock Liquid Glass Melingkupi Komposisi 404 */}
      <div className="relative ios-glass-dock rounded-[2.25rem] sm:rounded-[2.75rem] px-6 py-5 sm:px-10 sm:py-7 md:px-12 md:py-8 flex items-center justify-center gap-3 sm:gap-5 md:gap-7 overflow-hidden">
        {/* Kilau Garis Atas Liquid Glass */}
        <span
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-95"
          aria-hidden="true"
        />

        {/* Angka 4 Kiri */}
        <span
          aria-hidden="true"
          className="font-modern-num text-[4.5rem] sm:text-[6.75rem] md:text-[8.25rem] font-extrabold leading-none tracking-[-0.06em] bg-clip-text text-transparent drop-shadow-[0_10px_20px_rgba(20,77,31,0.12)]"
          style={{
            backgroundImage:
              'linear-gradient(165deg, #144D1F 10%, #2F9229 62%, #7ED957 100%)',
          }}
        >
          4
        </span>

        {/* Portal Kaca Tengah sebagai Angka "0" berisi Ilustrasi 3D Diorama */}
        <div
          className="relative w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full ios-glass-portal p-2 sm:p-2.5 flex items-center justify-center shrink-0 parallax-layer"
          style={{ '--px': '10px', '--py': '8px', '--pr': '1.2deg' }}
        >
          {/* Lapisan Dalam Portal */}
          <div className="relative w-full h-full rounded-full overflow-hidden shadow-[inset_0_4px_14px_rgba(20,77,31,0.14)] bg-gradient-to-b from-[#EAF8F2] via-[#F7FBF3] to-[#E6F4DC]">
            <svg viewBox="0 0 220 220" className="w-full h-full">
              <defs>
                <radialGradient id="portalSun" cx="72%" cy="24%" r="48%">
                  <stop offset="0%" stopColor="#FFE98A" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#FFD23F" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FFD23F" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hillBack" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9CE678" />
                  <stop offset="100%" stopColor="#4BB93B" />
                </linearGradient>
                <linearGradient id="hillFront" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#7ED957" />
                  <stop offset="55%" stopColor="#3BAE2B" />
                  <stop offset="100%" stopColor="#144D1F" />
                </linearGradient>
                <linearGradient id="woodPost" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C88A55" />
                  <stop offset="55%" stopColor="#A86B3D" />
                  <stop offset="100%" stopColor="#7A4824" />
                </linearGradient>
                <linearGradient
                  id="woodBoardLight"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#DF9F67" />
                  <stop offset="100%" stopColor="#A86B3D" />
                </linearGradient>
                <linearGradient
                  id="woodBoardWarm"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#C8834B" />
                  <stop offset="100%" stopColor="#8A5229" />
                </linearGradient>
                <linearGradient id="lensRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE169" />
                  <stop offset="50%" stopColor="#FF9F2E" />
                  <stop offset="100%" stopColor="#C86D1F" />
                </linearGradient>
                <radialGradient id="lensGlass" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                  <stop offset="55%" stopColor="#D8F5FF" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#7ED957" stopOpacity="0.22" />
                </radialGradient>
                <linearGradient
                  id="sproutLeaf"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#A8F07A" />
                  <stop offset="100%" stopColor="#268523" />
                </linearGradient>
              </defs>

              {/* Pendaran Matahari Hangat */}
              <circle cx="158" cy="52" r="78" fill="url(#portalSun)" />
              <circle cx="158" cy="52" r="14" fill="#FFD23F" opacity="0.92" />

              {/* Awan Minimalis Melayang Halus */}
              <g className="animate-cloud-drift" opacity="0.85">
                <path
                  d="M36 62 C36 55, 43 51, 50 53 C54 46, 65 46, 70 53 C76 53, 81 57, 81 62 C81 67, 76 70, 70 70 L45 70 C40 70, 36 67, 36 62 Z"
                  fill="#FFFFFF"
                />
              </g>
              <g className="animate-cloud-drift-slow" opacity="0.68">
                <path
                  d="M142 90 C142 86, 146 83, 151 84 C154 80, 162 80, 165 84 C170 84, 173 87, 173 90 C173 93, 170 95, 165 95 L148 95 C144 95, 142 93, 142 90 Z"
                  fill="#FFFFFF"
                />
              </g>

              {/* Lintasan Putus-Putus Pesawat Kertas Tersesat */}
              <path
                d="M28 118 C52 94, 72 82, 92 86 C114 90, 128 66, 152 64"
                fill="none"
                stroke="#3BAE2B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="3.5 6"
                opacity="0.45"
              />

              {/* Pesawat Kertas Kecil (Kraft) Melayang */}
              <g className="animate-plane-bob">
                <g transform="translate(132 45) rotate(-14)">
                  <polygon
                    points="0,12 28,2 14,18"
                    fill="#FFFDF5"
                    stroke="#E7D4B5"
                    strokeWidth="0.8"
                  />
                  <polygon points="14,18 28,2 20,22" fill="#F2D7A8" />
                  <polygon points="14,18 20,22 15,24" fill="#C9965B" />
                </g>
              </g>

              {/* Bukit Hijau Belakang */}
              <path
                d="M-10 170 Q58 124 134 156 T230 148 L230 230 L-10 230 Z"
                fill="url(#hillBack)"
                opacity="0.72"
              />

              {/* Bukit Hijau Depan */}
              <path
                d="M-10 176 Q74 134 152 162 T232 174 L232 230 L-10 230 Z"
                fill="url(#hillFront)"
              />

              {/* Jalan Setapak Kecil Berujung Buntu */}
              <path
                d="M96 224 C98 198, 108 182, 114 166 C117 159, 122 158, 125 166 C130 182, 138 200, 146 224 Z"
                fill="#F5E6C8"
                opacity="0.78"
              />

              {/* Bayangan Papan Petunjuk di Rumput */}
              <ellipse
                cx="104"
                cy="171"
                rx="26"
                ry="6"
                fill="#144D1F"
                opacity="0.24"
              />

              {/* Papan Petunjuk Kayu 3D */}
              <g transform="translate(102 104) rotate(-5)">
                <rect
                  x="-5.5"
                  y="0"
                  width="11"
                  height="68"
                  rx="4.5"
                  fill="url(#woodPost)"
                />
                <path
                  d="M-40 12 L10 12 C12.5 12, 14 13.5, 14 16 L14 28 C14 30.5, 12.5 32, 10 32 L-40 32 L-50 22 Z"
                  fill="url(#woodBoardLight)"
                  stroke="#FFF7E8"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                />
                <line
                  x1="-35"
                  y1="20"
                  x2="-10"
                  y2="20"
                  stroke="#FFFDF5"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                <line
                  x1="-29"
                  y1="25.5"
                  x2="-16"
                  y2="25.5"
                  stroke="#FFFDF5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.48"
                />

                <path
                  d="M-12 36 L38 36 L48 46 L38 56 L-12 56 C-14.5 56, -16 54.5, -16 52 L-16 40 C-16 37.5, -14.5 36, -12 36 Z"
                  fill="url(#woodBoardWarm)"
                  stroke="#FFF7E8"
                  strokeWidth="1"
                  strokeOpacity="0.32"
                />
                <circle cx="0" cy="22" r="2" fill="#FFF3D6" opacity="0.8" />
                <circle cx="0" cy="46" r="2" fill="#FFF3D6" opacity="0.8" />
                <text
                  x="20"
                  y="51"
                  textAnchor="middle"
                  fill="#FFFDF5"
                  fontSize="15"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  ?
                </text>

                <path
                  d="M0 2 C-2 -8, -11 -12, -16 -9 C-14 -1, -6 4, 0 2 Z"
                  fill="url(#sproutLeaf)"
                />
                <path
                  d="M1 1 C5 -9, 14 -12, 18 -8 C15 0, 7 4, 1 1 Z"
                  fill="#7ED957"
                />
              </g>

              {/* Kaca Pembesar 3D yang Bergerak Mencari Secara Halus */}
              <g className="animate-search-scan">
                <g transform="translate(142 128) rotate(-24)">
                  <rect
                    x="-5"
                    y="22"
                    width="10"
                    height="29"
                    rx="5"
                    fill="url(#woodPost)"
                  />
                  <rect
                    x="-3"
                    y="25"
                    width="2.5"
                    height="22"
                    rx="1.25"
                    fill="#FFFFFF"
                    opacity="0.32"
                  />
                  <rect
                    x="-5.5"
                    y="18"
                    width="11"
                    height="6"
                    rx="2.5"
                    fill="#FFD23F"
                  />
                  <circle cx="0" cy="0" r="20" fill="url(#lensGlass)" />
                  <circle
                    cx="0"
                    cy="0"
                    r="21"
                    fill="none"
                    stroke="url(#lensRim)"
                    strokeWidth="5.5"
                  />
                  <path
                    d="M-11 -9 A14 14 0 0 1 6 -12"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <circle cx="-11" cy="-3" r="1.8" fill="#FFFFFF" opacity="0.85" />
                </g>
              </g>

              <circle cx="54" cy="96" r="2.2" fill="#FFD23F" opacity="0.85" />
              <circle cx="176" cy="116" r="2.6" fill="#FFFFFF" opacity="0.9" />
            </svg>

            {/* Lengkungan Kilau Specular Liquid Glass di Atas Portal */}
            <span
              className="pointer-events-none absolute inset-x-4 top-1.5 h-[36%] rounded-full bg-gradient-to-b from-white/75 via-white/25 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Angka 4 Kanan */}
        <span
          aria-hidden="true"
          className="font-modern-num text-[4.5rem] sm:text-[6.75rem] md:text-[8.25rem] font-extrabold leading-none tracking-[-0.06em] bg-clip-text text-transparent drop-shadow-[0_10px_20px_rgba(20,77,31,0.12)]"
          style={{
            backgroundImage:
              'linear-gradient(165deg, #144D1F 10%, #2F9229 62%, #7ED957 100%)',
          }}
        >
          4
        </span>
      </div>
    </div>
  );
}
