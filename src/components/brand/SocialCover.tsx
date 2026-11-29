import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Mascot } from '@/components/brand/Mascot'

/**
 * Canvas fixo (em pixels reais) que e reduzido para caber na coluna.
 * Garante que o layout da capa seja sempre o mesmo, independente do tamanho
 * exibido na pagina.
 */
function CoverCanvas({
  width,
  height,
  children,
}: {
  width: number
  height: number
  children: ReactNode
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const update = () => setScale(el.clientWidth / width)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])

  return (
    <div ref={boxRef} className="relative w-full" style={{ height: height * scale }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

type SocialCoverProps = {
  /** Formato do modelo. */
  formato?: 'feed' | 'story'
}

/**
 * Modelo de capa/divulgacao. O conteudo e reativo ao formato, mas as
 * proportions sao fixas para o post respeitar o recorte de cada rede.
 */
export function SocialCover({ formato = 'feed' }: SocialCoverProps) {
  const story = formato === 'story'
  const W = story ? 1080 : 1200
  const H = story ? 1920 : 630

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A12] shadow-[0_0_60px_rgba(157,0,255,0.18)]">
      <CoverCanvas width={W} height={H}>
        {/* fundo espacial */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(157,0,255,0.35),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(57,255,20,0.22),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'repeating-linear-gradient(115deg, rgba(0,204,255,0.10) 0 2px, transparent 2px 26px), repeating-linear-gradient(-115deg, rgba(157,0,255,0.10) 0 2px, transparent 2px 34px)',
          }}
        />
        {/* estrelas */}
        <div className="absolute inset-0">
          {[
            ['18%', '12%', 6, '#00CCFF'],
            ['12%', '78%', 4, '#FFFFFF'],
            ['62%', '88%', 6, '#9D00FF'],
            ['72%', '22%', 4, '#FFFFFF'],
            ['28%', '58%', 4, '#39FF14'],
            ['88%', '40%', 4, '#00CCFF'],
          ].map(([top, left, size, color]) => (
            <span
              key={`${top}-${left}`}
              className="absolute rounded-full"
              style={{ top, left, width: size, height: size, backgroundColor: color }}
            />
          ))}
        </div>

        {/* conteudo */}
        <div
          className="relative flex h-full flex-col justify-between"
          style={{ padding: story ? 96 : 64 }}
        >
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-5">
              <Mascot
                uid={`cover-${formato}`}
                className="shrink-0 drop-shadow-[0_0_16px_rgba(57,255,20,0.5)]"
                style={{ width: story ? 150 : 96, height: story ? 150 : 96 }}
              />
              <p
                className="font-black leading-none tracking-tight"
                style={{ fontSize: story ? 64 : 56 }}
              >
                <span className="bg-gradient-to-r from-[#39FF14] via-[#00CCFF] to-[#9D00FF] bg-clip-text text-transparent">
                  Du Crazy
                </span>
                <span className="text-white"> Play</span>
              </p>
            </div>
            <span className="rounded-full border border-[#39FF14]/40 bg-[#39FF14]/10 px-6 py-3 font-bold tracking-[0.25em] text-[#39FF14] uppercase" style={{ fontSize: story ? 28 : 22 }}>
              Beta
            </span>
          </div>

          <div style={{ maxWidth: story ? 880 : 760 }}>
            <p
              className="font-semibold tracking-[0.3em] text-[#00CCFF] uppercase"
              style={{ fontSize: story ? 34 : 26 }}
            >
              Streaming espacial
            </p>
            <h3
              className="mt-4 font-black leading-[1.05] text-white"
              style={{ fontSize: story ? 92 : 78 }}
            >
              Todo seu universo de entretenimento em um so lugar
            </h3>
            <div className="mt-10 flex items-center gap-4">
              <span
                className="rounded-2xl bg-gradient-to-r from-[#39FF14] to-[#00CCFF] font-bold text-[#0A0A12] shadow-[0_0_20px_rgba(57,255,20,0.4)]"
                style={{ padding: story ? '20px 36px' : '14px 28px', fontSize: story ? 40 : 30 }}
              >
                ducrazyplay.app
              </span>
              <span
                className="rounded-2xl border border-white/20 font-semibold text-white/80"
                style={{ padding: story ? '20px 36px' : '14px 28px', fontSize: story ? 40 : 30 }}
              >
                Assista agora
              </span>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <p className="tracking-[0.25em] text-white/40 uppercase" style={{ fontSize: story ? 30 : 22 }}>
              {story ? '1080 x 1920' : '1200 x 630'}
            </p>
            <div
              className="h-2 rounded-full bg-gradient-to-r from-[#39FF14] via-[#00CCFF] to-[#9D00FF]"
              style={{ width: story ? 420 : 300 }}
            />
          </div>
        </div>
      </CoverCanvas>
    </div>
  )
}
