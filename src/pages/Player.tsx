import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, ListVideo, Play } from 'lucide-react'
import { useSession } from '@/lib/session'
import { html5PlayerUrl } from '@/lib/xtream'
import type { Channel } from '@/lib/types'

export default function Player() {
  const { id } = useParams()
  const location = useLocation()
  const { catalog, config } = useSession()
  const [modo, setModo] = useState<'nativo' | 'servidor'>('nativo')
  const [erro, setErro] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const item = useMemo<Channel | undefined>(() => {
    const fromState = (location.state as { item?: Channel } | null)?.item
    if (fromState) return fromState
    return catalog?.items.find((i) => i.id === id)
  }, [location.state, catalog, id])

  useEffect(() => {
    setErro(null)
  }, [id])

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-black text-white">Conteúdo não encontrado</h1>
        <p className="mt-3 text-sm text-white/55">Volte para a biblioteca e escolha um item para assistir.</p>
        <Link
          to="/biblioteca"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] px-6 py-3 text-sm font-bold text-[#0A0A12]"
        >
          <ArrowLeft className="h-4 w-4" /> Ir para a biblioteca
        </Link>
      </div>
    )
  }

  const isM3u8 = /\.m3u8(\?|$)/i.test(item.url)
  const xtream = config && config.type === 'xtream' ? config : null
  const podeUsarServidor = Boolean(xtream)
  const urlServidor =
    xtream && item.kind === 'live'
      ? html5PlayerUrl(
          xtream,
          `${xtream.server}/player_api.php?username=${encodeURIComponent(
            xtream.username,
          )}&password=${encodeURIComponent(xtream.password)}&action=get_live_stream&stream_id=${item.id.replace(
            'live-',
            '',
          )}&extension=ts`,
        )
      : item.url

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        to="/biblioteca"
        className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-[#39FF14]"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar à biblioteca
      </Link>

      <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_0_60px_rgba(157,0,255,0.18)]">
        <div className="relative aspect-video w-full bg-black">
          {modo === 'nativo' ? (
            <video
              ref={videoRef}
              src={item.url}
              controls
              autoPlay
              playsInline
              poster={item.logo}
              onError={() => setErro('Este formato não pôde ser reproduzido pelo navegador. Tente o player do servidor.')}
              className="h-full w-full"
            />
          ) : (
            <iframe
              src={urlServidor}
              title={item.name}
              allowFullScreen
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              className="h-full w-full border-0"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#11111c] px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-black text-white">{item.name}</h1>
            <p className="text-xs text-white/45">
              {item.kind === 'live' ? 'Canal ao vivo' : item.kind === 'vod' ? 'Filme' : 'Série'}
              {item.categoryName ? ` • ${item.categoryName}` : ''}
              {item.season ? ` • Temporada ${item.season}` : ''}
            </p>
          </div>

          {podeUsarServidor && (
            <button
              type="button"
              onClick={() => setModo(modo === 'nativo' ? 'servidor' : 'nativo')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 transition hover:border-[#39FF14]/60 hover:text-white"
            >
              {modo === 'nativo' ? <ListVideo className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {modo === 'nativo' ? 'Usar player do servidor' : 'Usar player do navegador'}
            </button>
          )}

          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 transition hover:border-[#9D00FF]/60 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" /> Abrir externo
          </a>
        </div>
      </div>

      {erro && (
        <p className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          {erro}
        </p>
      )}

      {isM3u8 && (
        <p className="mt-4 text-xs text-white/40">
          Este canal usa HLS (M3U8). Navegadores como Safari e o player do servidor reproduzem nativamente.
        </p>
      )}

      {item.plot && (
        <div className="mt-6 rounded-3xl border border-white/10 bg-[#11111c] p-6">
          <h2 className="text-sm font-bold tracking-[0.2em] text-[#39FF14] uppercase">Sinopse</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{item.plot}</p>
        </div>
      )}
    </div>
  )
}
