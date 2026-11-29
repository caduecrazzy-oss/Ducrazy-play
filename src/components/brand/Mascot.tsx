import type { CSSProperties } from 'react'

type MascotProps = {
  uid?: string
  className?: string
  style?: CSSProperties
  title?: string
}

/**
 * Mascote Du Crazy Play: alienigena verde simpatico dentro de uma nave espacial.
 * Oponente SVG, todos os ids sao prefixados por `uid` para evitar conflito.
 */
export function Mascot({ uid = 'm', className, style, title = 'Du Crazy Play, alienigena verde em uma nave espacial' }: MascotProps) {
  return (
    <svg viewBox="0 0 220 200" role="img" aria-label={title} className={className} style={style}>
      <defs>
        <linearGradient id={`${uid}-hull`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9D00FF" />
          <stop offset="55%" stopColor="#5A18B8" />
          <stop offset="100%" stopColor="#2A0B63" />
        </linearGradient>
        <linearGradient id={`${uid}-dome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9DFF5E" />
          <stop offset="60%" stopColor="#39FF14" />
          <stop offset="100%" stopColor="#1FA80A" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8CFF4D" />
          <stop offset="100%" stopColor="#39FF14" />
        </linearGradient>
        <linearGradient id={`${uid}-glow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00CCFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00CCFF" stopOpacity="0" />
        </linearGradient>
        <filter id={`${uid}-neon`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* halo / rastro do motor */}
      <ellipse cx="110" cy="176" rx="46" ry="16" fill={`url(#${uid}-glow)`} opacity="0.7" />

      {/* antena */}
      <g stroke="#39FF14" strokeWidth="3" strokeLinecap="round">
        <line x1="96" y1="42" x2="84" y2="22" />
        <line x1="124" y1="42" x2="136" y2="22" />
      </g>
      <circle cx="84" cy="20" r="5" fill="#00CCFF" filter={`url(#${uid}-neon)`} />
      <circle cx="136" cy="20" r="5" fill="#9D00FF" filter={`url(#${uid}-neon)`} />

      {/* cabeca do alienigena */}
      <ellipse cx="110" cy="72" rx="34" ry="33" fill={`url(#${uid}-skin)`} />
      <ellipse cx="96" cy="68" rx="11" ry="13" fill="#0A0A12" />
      <ellipse cx="124" cy="68" rx="11" ry="13" fill="#0A0A12" />
      <circle cx="99" cy="64" r="3.5" fill="#00CCFF" />
      <circle cx="127" cy="64" r="3.5" fill="#00CCFF" />
      <path d="M98 86 Q110 96 122 86" stroke="#0A0A12" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="84" cy="84" rx="6" ry="4" fill="#FF4FA3" opacity="0.55" />
      <ellipse cx="136" cy="84" rx="6" ry="4" fill="#FF4FA3" opacity="0.55" />

      {/* cupula de vidro */}
      <path
        d="M72 104 A38 40 0 0 1 148 104"
        fill="none"
        stroke="#00CCFF"
        strokeWidth="3"
        opacity="0.9"
        filter={`url(#${uid}-neon)`}
      />
      <path d="M78 98 Q88 66 110 66" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" />

      {/* casco da nave */}
      <path
        d="M14 122 C26 100 62 92 110 92 C158 92 194 100 206 122 C190 148 150 158 110 158 C70 158 30 148 14 122 Z"
        fill={`url(#${uid}-hull)`}
        stroke="#9D00FF"
        strokeWidth="2.5"
      />
      {/* faixa de luzes */}
      <path
        d="M28 126 C60 140 160 140 192 126"
        stroke="#39FF14"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        filter={`url(#${uid}-neon)`}
      />
      {/* luzes */}
      <g fill="#00CCFF">
        <circle cx="48" cy="118" r="4" />
        <circle cx="110" cy="104" r="5" />
        <circle cx="172" cy="118" r="4" />
      </g>
      {/* base */}
      <path d="M64 158 L74 174 L92 166 L110 178 L128 166 L146 174 L156 158 Z" fill="#2A0B63" stroke="#9D00FF" strokeWidth="2" />
      {/* propulsor */}
      <ellipse cx="110" cy="163" rx="16" ry="7" fill="#39FF14" filter={`url(#${uid}-neon)`} />
    </svg>
  )
}
