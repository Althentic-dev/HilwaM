import { cn } from '@/lib/utils'

interface VillageCityIllustrationProps {
  className?: string
  title?: string
}

/** Original illustration: a village landscape flowing into a city skyline. */
export function VillageCityIllustration({
  className,
  title = 'Ilustrasi desa dengan sawah dan pepohonan di kiri, kota dengan gedung di kanan, dihubungkan jalan dan truk.',
}: VillageCityIllustrationProps) {
  return (
    <svg
      viewBox="0 0 640 300"
      role="img"
      aria-label={title}
      className={cn('h-auto w-full', className)}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF3DE" />
          <stop offset="100%" stopColor="#F4EFE4" />
        </linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FBF7B" />
          <stop offset="100%" stopColor="#5E9A62" />
        </linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D8C8A8" />
          <stop offset="100%" stopColor="#9AA3A0" />
        </linearGradient>
      </defs>

      <rect width="640" height="300" rx="24" fill="url(#sky)" />

      {/* Sun */}
      <circle cx="86" cy="62" r="24" fill="#E9B949" opacity="0.95" />
      <circle cx="86" cy="62" r="34" fill="#E9B949" opacity="0.18" />

      {/* Rolling hills */}
      <path d="M0 170c60-40 120-40 180 0 50 32 110 32 160 0V300H0Z" fill="#DCE9DF" />
      <path d="M0 198c70-30 140-24 210 10 40 20 80 18 120 2V300H0Z" fill="url(#field)" opacity="0.9" />

      {/* City ground */}
      <path d="M380 300V214c40-20 90-22 140-6 44 14 80 16 120 4v88Z" fill="#E4DED2" />

      {/* Village houses */}
      <g>
        <rect x="62" y="172" width="58" height="40" rx="4" fill="#FFFCF5" stroke="#104C3B" strokeWidth="2.5" />
        <path d="M56 174 91 148l35 26Z" fill="#B7791F" stroke="#104C3B" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="80" y="188" width="14" height="24" rx="2" fill="#104C3B" />
        <rect x="100" y="184" width="10" height="10" rx="1.5" fill="#E9B949" stroke="#104C3B" strokeWidth="2" />
      </g>
      <g>
        <rect x="138" y="188" width="46" height="32" rx="4" fill="#F8E7C6" stroke="#104C3B" strokeWidth="2.5" />
        <path d="M133 190 161 168l28 22Z" fill="#397A56" stroke="#104C3B" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="153" y="200" width="11" height="20" rx="2" fill="#104C3B" />
      </g>

      {/* Trees */}
      <g fill="#397A56">
        <circle cx="42" cy="160" r="18" />
        <circle cx="58" cy="150" r="13" />
        <circle cx="210" cy="188" r="16" />
        <circle cx="226" cy="180" r="11" />
      </g>
      <g stroke="#104C3B" strokeWidth="3" strokeLinecap="round">
        <path d="M48 170v30" />
        <path d="M216 196v24" />
      </g>

      {/* Rice field rows */}
      <g stroke="#104C3B" strokeWidth="1.6" opacity="0.25">
        <path d="M24 232h170M16 244h184M10 256h190M6 268h196M4 280h198" />
      </g>

      {/* River */}
      <path d="M0 292c40-10 70-8 104-20 22-8 40-6 60 2 20 8 34 12 54 8" fill="none" stroke="#9EC3D3" strokeWidth="10" strokeLinecap="round" opacity="0.8" />

      {/* Connecting road */}
      <path d="M200 290C270 276 300 250 360 240c50-8 92-10 280-12" fill="none" stroke="url(#road)" strokeWidth="18" strokeLinecap="round" />
      <path d="M208 290C278 276 306 252 364 242c50-8 90-10 268-12" fill="none" stroke="#FFFCF5" strokeWidth="2" strokeDasharray="10 12" opacity="0.8" />

      {/* Truck carrying produce */}
      <g transform="translate(286 258)">
        <rect x="0" y="0" width="40" height="18" rx="3" fill="#E9B949" stroke="#104C3B" strokeWidth="2" />
        <rect x="40" y="5" width="16" height="13" rx="3" fill="#FFFCF5" stroke="#104C3B" strokeWidth="2" />
        <circle cx="12" cy="20" r="5" fill="#104C3B" />
        <circle cx="46" cy="20" r="5" fill="#104C3B" />
        <path d="M5 5h12M5 10h9" stroke="#104C3B" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* City buildings */}
      <g>
        <rect x="392" y="130" width="46" height="112" rx="4" fill="#FFFCF5" stroke="#104C3B" strokeWidth="2.5" />
        <rect x="444" y="96" width="38" height="146" rx="4" fill="#104C3B" />
        <rect x="488" y="142" width="42" height="100" rx="4" fill="#FFFCF5" stroke="#104C3B" strokeWidth="2.5" />
        <rect x="536" y="118" width="34" height="124" rx="4" fill="#547C91" />
        <rect x="576" y="156" width="46" height="86" rx="4" fill="#FFFCF5" stroke="#104C3B" strokeWidth="2.5" />
        <g fill="#E9B949">
          <rect x="402" y="144" width="8" height="8" rx="1" />
          <rect x="418" y="144" width="8" height="8" rx="1" />
          <rect x="402" y="160" width="8" height="8" rx="1" />
          <rect x="418" y="160" width="8" height="8" rx="1" />
          <rect x="452" y="112" width="7" height="7" rx="1" />
          <rect x="466" y="112" width="7" height="7" rx="1" />
          <rect x="452" y="128" width="7" height="7" rx="1" />
          <rect x="466" y="128" width="7" height="7" rx="1" />
          <rect x="498" y="154" width="7" height="7" rx="1" />
          <rect x="512" y="154" width="7" height="7" rx="1" />
          <rect x="498" y="170" width="7" height="7" rx="1" />
          <rect x="512" y="170" width="7" height="7" rx="1" />
          <rect x="586" y="168" width="7" height="7" rx="1" />
          <rect x="600" y="168" width="7" height="7" rx="1" />
        </g>
      </g>

      {/* City bus */}
      <g transform="translate(500 258)">
        <rect width="60" height="24" rx="5" fill="#E9B949" stroke="#104C3B" strokeWidth="2" />
        <rect x="5" y="4" width="14" height="9" rx="2" fill="#FFFCF5" />
        <rect x="23" y="4" width="14" height="9" rx="2" fill="#FFFCF5" />
        <rect x="41" y="4" width="14" height="9" rx="2" fill="#FFFCF5" />
        <circle cx="12" cy="26" r="5" fill="#104C3B" />
        <circle cx="48" cy="26" r="5" fill="#104C3B" />
      </g>

      {/* Labels */}
      <g>
        <rect x="24" y="18" width="92" height="26" rx="13" fill="#104C3B" />
        <text x="70" y="35" textAnchor="middle" fill="#FFFCF5" fontSize="12" fontWeight="800" fontFamily="Nunito Sans, sans-serif">
          DESA
        </text>
        <rect x="524" y="18" width="92" height="26" rx="13" fill="#E9B949" />
        <text x="570" y="35" textAnchor="middle" fill="#083B2E" fontSize="12" fontWeight="800" fontFamily="Nunito Sans, sans-serif">
          KOTA
        </text>
      </g>
    </svg>
  )
}
