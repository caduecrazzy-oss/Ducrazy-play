import { Mascot } from '@/components/brand/Mascot'

type LogoProps = {
  className?: string
  showTagline?: boolean
}

/** Lockup horizontal: mascote + wordmark "Du Crazy Play". */
export function Logo({ className, showTagline = true }: LogoProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <Mascot uid="logo" className="h-16 w-16 shrink-0 drop-shadow-[0_0_18px_rgba(57,255,20,0.45)]" />
        <div className="leading-none">
          <p className="text-3xl font-black tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-[#39FF14] via-[#00CCFF] to-[#9D00FF] bg-clip-text text-transparent">
              Du Crazy
            </span>
            <span className="text-white"> Play</span>
          </p>
          {showTagline && (
            <p className="mt-1.5 text-[11px] font-semibold tracking-[0.35em] text-[#00CCFF]/80 uppercase">
              Streaming do futuro
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/** Icone quadrado do aplicativo (1:1). */
export function AppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" role="img" aria-label="Icone do aplicativo Du Crazy Play" className={className}>
      <defs>
        <linearGradient id="ai-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1A0B3D" />
          <stop offset="50%" stopColor="#0A0A12" />
          <stop offset="100%" stopColor="#05231F" />
        </linearGradient>
        <linearGradient id="ai-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#39FF14" />
          <stop offset="50%" stopColor="#00CCFF" />
          <stop offset="100%" stopColor="#9D00FF" />
        </linearGradient>
        <filter id="ai-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="512" height="512" rx="112" fill="url(#ai-bg)" />
      <rect
        x="14"
        y="14"
        width="484"
        height="484"
        rx="100"
        fill="none"
        stroke="url(#ai-ring)"
        strokeWidth="10"
        filter="url(#ai-glow)"
      />

      {/* estrelas */}
      <g fill="#00CCFF">
        <circle cx="70" cy="86" r="4" opacity="0.9" />
        <circle cx="440" cy="120" r="3" opacity="0.7" />
        <circle cx="120" cy="430" r="3" opacity="0.6" />
      </g>
      <g fill="#9D00FF">
        <circle cx="400" cy="420" r="4" opacity="0.8" />
        <circle cx="60" cy="300" r="3" opacity="0.6" />
      </g>

      <g transform="translate(76 96) scale(1.64)">
        <defs>
          <linearGradient id="ai-hull" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9D00FF" />
            <stop offset="55%" stopColor="#5A18B8" />
            <stop offset="100%" stopColor="#2A0B63" />
          </linearGradient>
          <linearGradient id="ai-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8CFF4D" />
            <stop offset="100%" stopColor="#39FF14" />
          </linearGradient>
          <filter id="ai-neon" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g stroke="#39FF14" strokeWidth="3" strokeLinecap="round">
          <line x1="96" y1="42" x2="84" y2="22" />
          <line x1="124" y1="42" x2="136" y2="22" />
        </g>
        <circle cx="84" cy="20" r="5" fill="#00CCFF" filter="url(#ai-neon)" />
        <circle cx="136" cy="20" r="5" fill="#9D00FF" filter="url(#ai-neon)" />

        <ellipse cx="110" cy="72" rx="34" ry="33" fill="url(#ai-skin)" />
        <ellipse cx="96" cy="68" rx="11" ry="13" fill="#0A0A12" />
        <ellipse cx="124" cy="68" rx="11" ry="13" fill="#0A0A12" />
        <circle cx="99" cy="64" r="3.5" fill="#00CCFF" />
        <circle cx="127" cy="64" r="3.5" fill="#00CCFF" />
        <path d="M98 86 Q110 96 122 86" stroke="#0A0A12" strokeWidth="4" fill="none" strokeLinecap="round" />

        <path d="M72 104 A38 40 0 0 1 148 104" fill="none" stroke="#00CCFF" strokeWidth="3" filter="url(#ai-neon)" />
        <path
          d="M14 122 C26 100 62 92 110 92 C158 92 194 100 206 122 C190 148 150 158 110 158 C70 158 30 148 14 122 Z"
          fill="url(#ai-hull)"
          stroke="#9D00FF"
          strokeWidth="2.5"
        />
        <path d="M28 126 C60 140 160 140 192 126" stroke="#39FF14" strokeWidth="5" fill="none" strokeLinecap="round" filter="url(#ai-neon)" />
        <g fill="#00CCFF">
          <circle cx="48" cy="118" r="4" />
          <circle cx="110" cy="104" r="5" />
          <circle cx="172" cy="118" r="4" />
        </g>
        <path d="M64 158 L74 174 L92 166 L110 178 L128 166 L146 174 L156 158 Z" fill="#2A0B63" stroke="#9D00FF" strokeWidth="2" />
        <ellipse cx="110" cy="163" rx="16" ry="7" fill="#39FF14" filter="url(#ai-neon)" />
      </g>
    </svg>
  )
}
