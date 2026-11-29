import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Link2, Server, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useSession } from '@/lib/session'
import { normalizeServer } from '@/lib/xtream'
import { Mascot } from '@/components/brand/Mascot'
import { VoiceGreeting } from '@/components/Voice'
import { getAvisos, getSettings, type Aviso } from '@/lib/adminStore'

export default function Home() {
  const navigate = useNavigate()
  const { signIn, loading, error } = useSession()
  const [modo, setModo] = useState<'m3u' | 'xtream'>('m3u')
  const [m3u, setM3u] = useState('')
  const [server, setServer] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [erroLocal, setErroLocal] = useState<string | null>(null)
  const [aviso, setAviso] = useState<Aviso | null>(null)
  const [manutencao, setManutencao] = useState(false)

  useEffect(() => {
    const destaque = getAvisos().find((a) => a.destaque)
    if (destaque) setAviso(destaque)
    if (getSettings().modoManutencao) setManutencao(true)
  }, [])

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    setErroLocal(null)
    try {
      if (modo === 'm3u') {
        if (!m3u.trim()) throw new Error('Cole o link da lista M3U.')
        await signIn({ type: 'm3u', url: m3u.trim() })
      } else {
        if (!server.trim() || !username.trim() || !password.trim())
          throw new Error('Preencha servidor, usuário e senha.')
        await signIn({
          type: 'xtream',
          server: normalizeServer(server),
          username: username.trim(),
          password,
        })
      }
      navigate('/biblioteca')
    } catch (err) {
      setErroLocal(err instanceof Error ? err.message : 'Não foi possível carregar a lista.')
    }
  }

  return (
    <div className="relative">
      {(manutencao || aviso) && (
        <div className="relative mx-auto max-w-7xl px-4 pt-4 sm:px-6">
          {manutencao && (
            <p className="rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm font-semibold text-amber-200">
              🛠️ Estamos atualizando o Du Crazy Play. Alguns recursos podem estar temporariamente indisponíveis.
            </p>
          )}
          {aviso && (
            <p className="mt-3 rounded-2xl border border-[#9D00FF]/35 bg-[#9D00FF]/10 px-4 py-3 text-sm text-white/80">
              📢 <strong className="text-white">{aviso.titulo}</strong> — {aviso.mensagem}
            </p>
          )}
        </div>
      )}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_85%_-10%,rgba(157,0,255,0.30),transparent_55%),radial-gradient(circle_at_0%_90%,rgba(57,255,20,0.14),transparent_45%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00CCFF]/30 bg-[#00CCFF]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#00CCFF] uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Player de streaming
          </span>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            <span className="bg-gradient-to-r from-[#39FF14] via-[#00CCFF] to-[#9D00FF] bg-clip-text text-transparent">
              Du Crazy Play
            </span>
            <br />
            <span className="text-white">Seu conteúdo, do seu jeito</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60">
            Conecte sua lista M3U ou suas credenciais Xtream Codes e assista canais ao vivo, filmes e séries em um
            player limpo, rápido e feito para celular e TV.
          </p>

          <div className="mt-8 max-w-md">
            <VoiceGreeting />
          </div>

          <div className="mt-8 grid max-w-md gap-3 sm:grid-cols-3">
            {[
              ['Ao vivo', 'Canais em tempo real'],
              ['Filmes', 'Biblioteca completa'],
              ['Séries', 'Temporadas e episódios'],
            ].map(([titulo, desc]) => (
              <div key={titulo} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm font-bold text-white">{titulo}</p>
                <p className="mt-1 text-xs text-white/50">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Mascot uid="home" className="w-full max-w-sm drop-shadow-[0_0_45px_rgba(57,255,20,0.32)]" />
        </div>
      </div>

      <section className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#11111c] p-6 shadow-[0_0_60px_rgba(157,0,255,0.10)] sm:p-8">
          <h2 className="text-xl font-black text-white sm:text-2xl">Conectar sua fonte</h2>
          <p className="mt-2 text-sm text-white/50">
            As credenciais ficam apenas no seu navegador e são usadas somente para buscar a lista.
          </p>

          <div className="mt-6 inline-flex rounded-full border border-white/10 bg-black/40 p-1">
            {(
              [
                ['m3u', 'Lista M3U', Link2],
                ['xtream', 'Xtream Codes', Server],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setModo(id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  modo === id ? 'bg-[#39FF14] text-[#0A0A12]' : 'text-white/60 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>

          <form onSubmit={enviar} className="mt-6 grid gap-4">
            {modo === 'm3u' ? (
              <div className="grid gap-2">
                <Label htmlFor="m3u">Link da lista M3U</Label>
                <Input
                  id="m3u"
                  value={m3u}
                  onChange={(e) => setM3u(e.target.value)}
                  placeholder="http://servidor.com:8080/get.php?username=...&type=m3u_plus"
                  className="h-11 border-white/15 bg-black/40 text-sm focus-visible:border-[#39FF14]"
                />
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="server">Servidor</Label>
                  <Input
                    id="server"
                    value={server}
                    onChange={(e) => setServer(e.target.value)}
                    placeholder="servidor.com:8080"
                    className="h-11 border-white/15 bg-black/40 text-sm focus-visible:border-[#39FF14]"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="username">Usuário</Label>
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="usuario"
                    className="h-11 border-white/15 bg-black/40 text-sm focus-visible:border-[#39FF14]"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="h-11 border-white/15 bg-black/40 text-sm focus-visible:border-[#39FF14]"
                  />
                </div>
              </div>
            )}

            {(erroLocal || error) && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {erroLocal || error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] text-base font-black text-[#0A0A12] shadow-[0_0_28px_rgba(57,255,20,0.30)] hover:opacity-90"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
              {loading ? 'Carregando...' : 'Carregar Lista'}
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
