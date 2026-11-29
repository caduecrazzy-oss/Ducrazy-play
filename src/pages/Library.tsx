import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Film, Loader2, Play, Radio, Tv } from 'lucide-react'
import { useSession } from '@/lib/session'
import type { Channel, StreamKind } from '@/lib/types'
import { VoiceSearch } from '@/components/Voice'

const abas: { id: 'todos' | StreamKind; label: string; icon: typeof Tv }[] = [
  { id: 'todos', label: 'Todos', icon: Tv },
  { id: 'live', label: 'Ao vivo', icon: Radio },
  { id: 'vod', label: 'Filmes', icon: Film },
  { id: 'series', label: 'Séries', icon: Tv },
]

export default function Library() {
  const { catalog, loading, error } = useSession()
  const navigate = useNavigate()
  const [aba, setAba] = useState<'todos' | StreamKind>('todos')
  const [categoria, setCategoria] = useState<string>('todas')
  const [busca, setBusca] = useState('')

  const categorias = useMemo(() => {
    if (!catalog) return []
    const kinds = aba === 'todos' ? ['live', 'vod', 'series'] : [aba]
    return catalog.categories.filter((c) => kinds.includes(c.kind))
  }, [catalog, aba])

  const itens = useMemo(() => {
    if (!catalog) return []
    return catalog.items.filter((item) => {
      if (aba !== 'todos' && item.kind !== aba) return false
      if (categoria !== 'todas' && item.categoryId !== categoria) return false
      if (busca.trim() && !item.name.toLowerCase().includes(busca.trim().toLowerCase())) return false
      return true
    })
  }, [catalog, aba, categoria, busca])

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-white/60">
        <Loader2 className="h-8 w-8 animate-spin text-[#39FF14]" />
        Carregando sua biblioteca...
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-black text-white">Não foi possível carregar a lista</h1>
        <p className="mt-3 text-sm text-white/55">{error}</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] px-6 py-3 text-sm font-bold text-[#0A0A12]"
        >
          Tentar novamente
        </Link>
      </div>
    )
  }

  if (!catalog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-black text-white">Sua biblioteca está vazia</h1>
        <p className="mt-3 text-sm text-white/55">
          Conecte uma lista M3U ou credenciais Xtream Codes para carregar canais, filmes e séries.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] px-6 py-3 text-sm font-bold text-[#0A0A12]"
        >
          Conectar fonte
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          {abas.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setAba(id)
                setCategoria('todas')
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                aba === id
                  ? 'bg-[#39FF14] text-[#0A0A12]'
                  : 'border border-white/12 text-white/65 hover:border-white/30 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}

          <div className="ml-auto w-full sm:w-72">
            <VoiceSearch
              value={busca}
              onChange={setBusca}
              placeholder="Digite ou fale o que deseja assistir..."
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setCategoria('todas')}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              categoria === 'todas'
                ? 'bg-[#9D00FF] text-white'
                : 'border border-white/10 text-white/55 hover:text-white'
            }`}
          >
            Todas as categorias
          </button>
          {categorias.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategoria(c.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                categoria === c.id
                  ? 'bg-[#9D00FF] text-white'
                  : 'border border-white/10 text-white/55 hover:text-white'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="text-xs text-white/40">
          {itens.length} {itens.length === 1 ? 'item' : 'itens'} encontrado{itens.length === 1 ? '' : 's'}
        </p>
      </div>

      {itens.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-white/50">
          Nada encontrado aqui. Tente outra categoria ou limpe a busca.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {itens.map((item: Channel) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/player/${encodeURIComponent(item.id)}`, { state: { item } })}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#11111c] text-left transition hover:border-[#39FF14]/50 hover:shadow-[0_0_30px_rgba(57,255,20,0.18)]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black/40">
                {item.logo ? (
                  <img
                    src={item.logo}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center text-[#9D00FF]">
                    {item.kind === 'vod' ? <Film className="h-8 w-8" /> : <Radio className="h-8 w-8" />}
                  </span>
                )}
                <span className="absolute inset-0 grid place-items-center bg-black/45 opacity-0 transition group-hover:opacity-100">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#39FF14] text-[#0A0A12]">
                    <Play className="h-5 w-5 fill-current" />
                  </span>
                </span>
                {item.kind === 'live' && (
                  <span className="absolute top-2 left-2 rounded-full bg-[#9D00FF] px-2 py-0.5 text-[10px] font-bold text-white">
                    AO VIVO
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="line-clamp-2 text-xs leading-snug font-semibold text-white/85">{item.name}</p>
                {item.categoryName && <p className="mt-1 text-[10px] text-white/35">{item.categoryName}</p>}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
