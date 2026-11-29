import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import {
  AlertTriangle,
  Ban,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Megaphone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  Wrench,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Logo } from '@/components/brand/Logo'
import {
  addAviso,
  addUser,
  formatarData,
  getAvisos,
  getCredentials,
  getSettings,
  getUsers,
  isAdminLogged,
  loginAdmin,
  logoutAdmin,
  removeAviso,
  removeUser,
  saveSettings,
  statusOf,
  updateCredentials,
  updateUser,
  type AdminUser,
  type Aviso,
  type AvisoTipo,
} from '@/lib/adminStore'

const TIPOS_AVISO: { id: AvisoTipo; label: string; emoji: string }[] = [
  { id: 'comunicado', label: 'Comunicado Geral', emoji: '📢' },
  { id: 'atualizacao', label: 'Atualização do App', emoji: '🔄' },
  { id: 'novidade', label: 'Novidade / Promoção', emoji: '✨' },
  { id: 'manutencao', label: 'Manutenção', emoji: '🛠️' },
  { id: 'urgente', label: 'Urgente', emoji: '⚠️' },
]

const STATUS_STYLE: Record<string, string> = {
  ativo: 'border-[#39FF14]/40 bg-[#39FF14]/10 text-[#39FF14]',
  bloqueado: 'border-red-500/40 bg-red-500/10 text-red-300',
  vencido: 'border-amber-400/40 bg-amber-400/10 text-amber-300',
}

function Login({ onSucesso }: { onSucesso: () => void }) {
  const [email, setEmail] = useState('Ducrazyplay@gmail.com')
  const [senha, setSenha] = useState('')
  const [mostrar, setMostrar] = useState(false)
  const [erro, setErro] = useState('')

  const entrar = (e: FormEvent) => {
    e.preventDefault()
    setErro('')
    if (!email.trim() || !senha) {
      setErro('Preencha e-mail e senha.')
      return
    }
    if (loginAdmin(email, senha)) {
      toast.success('Bem-vindo ao painel!')
      onSucesso()
    } else {
      setErro('E-mail ou senha incorretos.')
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11111c] p-8 shadow-[0_0_60px_rgba(157,0,255,0.18)]">
        <div className="flex justify-center">
          <Logo showTagline={false} />
        </div>
        <h1 className="mt-6 text-center text-2xl font-black text-white">🔐 Área Administrativa</h1>
        <p className="mt-1 text-center text-sm text-white/50">Du Crazy Play — painel v2.0</p>

        <form onSubmit={entrar} className="mt-8 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="usuario-admin">E-mail</Label>
            <Input
              id="usuario-admin"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#39FF14]"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="senha-admin">Senha</Label>
            <div className="relative">
              <Input
                id="senha-admin"
                type={mostrar ? 'text' : 'password'}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                className="h-11 border-white/15 bg-black/40 pr-11 focus-visible:border-[#39FF14]"
              />
              <button
                type="button"
                onClick={() => setMostrar((v) => !v)}
                aria-label={mostrar ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-white/50 transition hover:text-white"
              >
                {mostrar ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {erro && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{erro}</p>
          )}

          <Button
            type="submit"
            className="h-12 w-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] font-black text-[#0A0A12] hover:opacity-90"
          >
            Entrar →
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-white/35">
          Acesso restrito. Os dados do painel ficam salvos apenas neste navegador.
        </p>
      </div>
    </div>
  )
}

function StatCard({
  valor,
  label,
  tom,
  icone,
}: {
  valor: number
  label: string
  tom: string
  icone: ReactNode
}) {
  return (
    <div className={`rounded-2xl border p-5 ${tom}`}>
      <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase opacity-80">
        {icone}
        {label}
      </div>
      <p className="mt-2 text-4xl font-black">{valor}</p>
    </div>
  )
}

export default function Admin() {
  const [logado, setLogado] = useState(isAdminLogged())
  const [usuarios, setUsuarios] = useState<AdminUser[]>(() => getUsers())
  const [avisos, setAvisos] = useState<Aviso[]>(() => getAvisos())
  const [busca, setBusca] = useState('')
  const [aba, setAba] = useState<'novo' | 'historico'>('novo')
  const [form, setForm] = useState({
    nome: '',
    contato: '',
    servidor: '',
    login: '',
    senha: '',
    validade: '',
  })
  const [avisoForm, setAvisoForm] = useState({
    tipo: 'comunicado' as AvisoTipo,
    titulo: '',
    mensagem: '',
    destaque: false,
    notificarTodos: false,
  })
  const [settings, setSettings] = useState(() => getSettings())
  const [senhas, setSenhas] = useState({ atual: '', nova: '', confirma: '' })

  useEffect(() => {
    setUsuarios(getUsers())
    setAvisos(getAvisos())
    setSettings(getSettings())
  }, [])

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q) return usuarios
    return usuarios.filter((u) =>
      [u.nome, u.contato, u.servidor, u.login].some((campo) => campo.toLowerCase().includes(q)),
    )
  }, [usuarios, busca])

  const ativos = usuarios.filter((u) => statusOf(u) === 'ativo').length
  const bloqueados = usuarios.filter((u) => statusOf(u) === 'bloqueado').length
  const vencidos = usuarios.filter((u) => statusOf(u) === 'vencido').length

  const cadastrar = (e: FormEvent) => {
    e.preventDefault()
    if (!form.nome.trim() || !form.servidor.trim() || !form.login.trim() || !form.senha.trim()) {
      toast.error('Preencha nome, servidor, login e senha.')
      return
    }
    setUsuarios(
      addUser({
        nome: form.nome.trim(),
        contato: form.contato.trim(),
        servidor: form.servidor.trim(),
        login: form.login.trim(),
        senha: form.senha.trim(),
        validade: form.validade,
        bloqueado: false,
      }),
    )
    setForm({ nome: '', contato: '', servidor: '', login: '', senha: '', validade: '' })
    toast.success('Usuário cadastrado com sucesso!')
  }

  const publicarAviso = (e: FormEvent) => {
    e.preventDefault()
    if (!avisoForm.titulo.trim() || !avisoForm.mensagem.trim()) {
      toast.error('Preencha título e mensagem do aviso.')
      return
    }
    setAvisos(addAviso(avisoForm))
    setAvisoForm({ tipo: 'comunicado', titulo: '', mensagem: '', destaque: false, notificarTodos: false })
    toast.success('Aviso publicado!')
  }

  const salvarContato = () => {
    saveSettings(settings)
    toast.success('Informações de suporte salvas.')
  }

  const salvarModo = () => {
    saveSettings(settings)
    toast.success(settings.modoManutencao ? 'Modo manutenção ativado.' : 'Modo manutenção desativado.')
  }

  const alterarSenha = () => {
    const creds = getCredentials()
    if (senhas.atual !== creds.senha) {
      toast.error('Senha atual incorreta.')
      return
    }
    if (senhas.nova.length < 6) {
      toast.error('A nova senha precisa ter ao menos 6 caracteres.')
      return
    }
    if (senhas.nova !== senhas.confirma) {
      toast.error('A confirmação não confere com a nova senha.')
      return
    }
    updateCredentials(creds.email, senhas.nova)
    setSenhas({ atual: '', nova: '', confirma: '' })
    toast.success('Senha do administrador alterada.')
  }

  if (!logado) return <Login onSucesso={() => setLogado(true)} />

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">⚙️ Painel — Du Crazy Play</h1>
          <p className="mt-1 text-sm text-white/45">
            Última atualização: <span>{formatarData(new Date().toISOString())}</span>
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            logoutAdmin()
            setLogado(false)
            toast.info('Sessão encerrada.')
          }}
          className="rounded-full border-white/20 text-white hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" /> Sair
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          valor={usuarios.length}
          label="Total"
          tom="border-white/10 bg-white/[0.04] text-white"
          icone={<Users className="h-3.5 w-3.5" />}
        />
        <StatCard
          valor={ativos}
          label="Ativos"
          tom="border-[#39FF14]/40 bg-[#39FF14]/10 text-[#39FF14]"
          icone={<CheckCircle2 className="h-3.5 w-3.5" />}
        />
        <StatCard
          valor={bloqueados}
          label="Bloqueados"
          tom="border-red-500/40 bg-red-500/10 text-red-300"
          icone={<Ban className="h-3.5 w-3.5" />}
        />
        <StatCard
          valor={vencidos}
          label="Vencidos"
          tom="border-amber-400/40 bg-amber-400/10 text-amber-300"
          icone={<AlertTriangle className="h-3.5 w-3.5" />}
        />
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#11111c] px-4">
        <Search className="h-4 w-4 text-white/40" />
        <input
          id="busca-usuario"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome, contato ou servidor..."
          className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
        />
        {busca && (
          <button
            type="button"
            onClick={() => setBusca('')}
            aria-label="Limpar busca"
            className="text-white/50 transition hover:text-white"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <section className="mt-6 rounded-3xl border border-white/10 bg-[#11111c] p-6">
        <h2 className="flex items-center gap-2 text-lg font-black text-white">
          <UserPlus className="h-5 w-5 text-[#39FF14]" /> Adicionar novo usuário
        </h2>
        <form onSubmit={cadastrar} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(
            [
              ['nome', 'Nome / Cliente', 'Nome do cliente', 'text'],
              ['contato', 'Contato', 'WhatsApp / E-mail', 'text'],
              ['servidor', 'Servidor', 'srv.ducrazy.com', 'text'],
              ['login', 'Login', 'usuario123', 'text'],
              ['senha', 'Senha', 'senha456', 'text'],
            ] as const
          ).map(([campo, label, placeholder, type]) => (
            <div key={campo} className="grid gap-2">
              <Label htmlFor={`novo-${campo}`}>{label}</Label>
              <Input
                id={`novo-${campo}`}
                type={type}
                value={form[campo]}
                onChange={(e) => setForm((f) => ({ ...f, [campo]: e.target.value }))}
                placeholder={placeholder}
                className="h-11 border-white/15 bg-black/40 focus-visible:border-[#39FF14]"
              />
            </div>
          ))}
          <div className="grid gap-2">
            <Label htmlFor="novo-validade">Válido até</Label>
            <Input
              id="novo-validade"
              type="date"
              value={form.validade}
              onChange={(e) => setForm((f) => ({ ...f, validade: e.target.value }))}
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#39FF14]"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <Button
              type="submit"
              className="h-11 rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] font-black text-[#0A0A12] hover:opacity-90"
            >
              <Plus className="h-4 w-4" /> Cadastrar usuário
            </Button>
          </div>
        </form>
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-[#11111c] p-6">
        <h2 className="text-lg font-black text-white">
          📋 Lista de usuários — <span className="text-sm font-semibold text-white/50">Exibindo {filtrados.length} de {usuarios.length}</span>
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] tracking-widest text-white/40 uppercase">
                <th className="py-3 pr-4">Nome</th>
                <th className="py-3 pr-4">Servidor</th>
                <th className="py-3 pr-4">Validade</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-white/40">
                    Nenhum usuário cadastrado ainda
                  </td>
                </tr>
              )}
              {filtrados.map((u) => {
                const status = statusOf(u)
                return (
                  <tr key={u.id} className="border-b border-white/5 text-white/80">
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-white">{u.nome}</p>
                      <p className="text-xs text-white/40">{u.contato || u.login}</p>
                    </td>
                    <td className="py-3 pr-4 text-white/60">{u.servidor}</td>
                    <td className="py-3 pr-4 text-white/60">{u.validade ? formatarData(`${u.validade}T12:00:00`) : '—'}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase ${STATUS_STYLE[status]}`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setUsuarios(updateUser(u.id, { bloqueado: !u.bloqueado }))
                            toast.success(u.bloqueado ? 'Usuário desbloqueado.' : 'Usuário bloqueado.')
                          }}
                          className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70 transition hover:border-[#9D00FF]/60 hover:text-white"
                        >
                          {u.bloqueado ? 'Desbloquear' : 'Bloquear'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nova = new Date()
                            nova.setDate(nova.getDate() + 30)
                            setUsuarios(updateUser(u.id, { validade: nova.toISOString().slice(0, 10) }))
                            toast.success('Validade renovada por 30 dias.')
                          }}
                          className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70 transition hover:border-[#9D00FF]/60 hover:text-white"
                        >
                          <RefreshCw className="h-3 w-3" /> Renovar
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUsuarios(removeUser(u.id))
                            toast.success('Usuário removido.')
                          }}
                          className="rounded-full border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300/80 transition hover:border-red-500/60 hover:text-red-300"
                        >
                          <Trash2 className="h-3 w-3" /> Remover
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#9D00FF]/25 bg-[#9D00FF]/5 p-6">
        <h2 className="flex items-center gap-2 text-lg font-black text-white">
          <Megaphone className="h-5 w-5 text-[#9D00FF]" /> Central de avisos — enviar para clientes
        </h2>

        <div className="mt-5 inline-flex rounded-full border border-white/10 bg-black/40 p-1">
          {(
            [
              ['novo', '✏️ Novo aviso'],
              ['historico', '📜 Histórico'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAba(id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                aba === id ? 'bg-[#9D00FF] text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {aba === 'novo' ? (
          <form onSubmit={publicarAviso} className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="tipo-aviso">Tipo de aviso</Label>
              <select
                id="tipo-aviso"
                value={avisoForm.tipo}
                onChange={(e) => setAvisoForm((a) => ({ ...a, tipo: e.target.value as AvisoTipo }))}
                className="h-11 rounded-md border border-white/15 bg-black/40 px-3 text-sm text-white"
              >
                {TIPOS_AVISO.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#11111c]">
                    {t.emoji} {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="titulo-aviso">Título</Label>
              <Input
                id="titulo-aviso"
                value={avisoForm.titulo}
                onChange={(e) => setAvisoForm((a) => ({ ...a, titulo: e.target.value }))}
                placeholder="Ex: Nova atualização disponível!"
                className="h-11 border-white/15 bg-black/40 focus-visible:border-[#9D00FF]"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="texto-aviso">Mensagem</Label>
              <textarea
                id="texto-aviso"
                rows={4}
                value={avisoForm.mensagem}
                onChange={(e) => setAvisoForm((a) => ({ ...a, mensagem: e.target.value }))}
                placeholder="Escreva sua mensagem aqui..."
                className="rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-2 text-sm text-white/70">
                <input
                  type="checkbox"
                  checked={avisoForm.destaque}
                  onChange={(e) => setAvisoForm((a) => ({ ...a, destaque: e.target.checked }))}
                  className="h-4 w-4 accent-[#9D00FF]"
                />
                Destacar na tela inicial do app
              </label>
              <label className="flex items-center gap-2 text-sm text-white/70">
                <input
                  type="checkbox"
                  checked={avisoForm.notificarTodos}
                  onChange={(e) => setAvisoForm((a) => ({ ...a, notificarTodos: e.target.checked }))}
                  className="h-4 w-4 accent-[#9D00FF]"
                />
                Notificar todos os usuários agora
              </label>
            </div>
            <Button
              type="submit"
              className="h-11 w-full rounded-full bg-gradient-to-r from-[#9D00FF] to-[#00CCFF] font-black text-white hover:opacity-90"
            >
              <Bell className="h-4 w-4" /> Publicar aviso
            </Button>
          </form>
        ) : (
          <div className="mt-6 grid gap-3">
            {avisos.length === 0 && (
              <p className="rounded-2xl border border-white/10 bg-black/30 px-4 py-8 text-center text-sm text-white/40">
                Nenhum aviso enviado ainda
              </p>
            )}
            {avisos.map((a) => {
              const tipo = TIPOS_AVISO.find((t) => t.id === a.tipo)
              return (
                <article key={a.id} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-white">
                      {tipo?.emoji} {a.titulo}
                    </h3>
                    <div className="flex items-center gap-2">
                      {a.destaque && (
                        <span className="rounded-full border border-[#39FF14]/40 bg-[#39FF14]/10 px-2 py-0.5 text-[10px] font-bold text-[#39FF14] uppercase">
                          Destaque
                        </span>
                      )}
                      {a.notificarTodos && (
                        <span className="rounded-full border border-[#00CCFF]/40 bg-[#00CCFF]/10 px-2 py-0.5 text-[10px] font-bold text-[#00CCFF] uppercase">
                          Notificado
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setAvisos(removeAviso(a.id))
                          toast.success('Aviso removido.')
                        }}
                        aria-label="Remover aviso"
                        className="text-red-300/70 transition hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm text-white/65">{a.mensagem}</p>
                  <p className="mt-2 text-xs text-white/35">Publicado em {formatarData(a.criadoEm)}</p>
                </article>
              )
            })}
          </div>
        )}
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-[#11111c] p-6">
          <h2 className="flex items-center gap-2 text-lg font-black text-white">
            <ShieldCheck className="h-5 w-5 text-[#00CCFF]" /> Informações de suporte
          </h2>
          <div className="mt-4 grid gap-2">
            <Label htmlFor="contato-whatsapp">WhatsApp</Label>
            <Input
              id="contato-whatsapp"
              value={settings.whatsapp}
              onChange={(e) => setSettings((s) => ({ ...s, whatsapp: e.target.value }))}
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#00CCFF]"
            />
          </div>
          <div className="mt-3 grid gap-2">
            <Label htmlFor="contato-grupo">Grupo WhatsApp</Label>
            <Input
              id="contato-grupo"
              value={settings.grupo}
              onChange={(e) => setSettings((s) => ({ ...s, grupo: e.target.value }))}
              placeholder="Link do grupo"
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#00CCFF]"
            />
          </div>
          <Button
            type="button"
            onClick={salvarContato}
            className="mt-4 h-11 w-full rounded-full border border-[#00CCFF]/40 bg-[#00CCFF]/10 font-bold text-[#00CCFF] hover:bg-[#00CCFF]/20"
          >
            Salvar contato
          </Button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#11111c] p-6">
          <h2 className="flex items-center gap-2 text-lg font-black text-white">
            <Wrench className="h-5 w-5 text-[#39FF14]" /> Sistema
          </h2>
          <label className="mt-4 flex items-start gap-2 text-sm text-white/70">
            <input
              id="modo-manutencao"
              type="checkbox"
              checked={settings.modoManutencao}
              onChange={(e) => setSettings((s) => ({ ...s, modoManutencao: e.target.checked }))}
              className="mt-0.5 h-4 w-4 accent-[#39FF14]"
            />
            Modo manutenção (avisa todos que estamos atualizando)
          </label>
          <p className="mt-3 text-xs text-white/40">
            Com o modo ativo, a tela inicial do app exibe um aviso de atualização para todos os visitantes.
          </p>
          <Button
            type="button"
            onClick={salvarModo}
            className="mt-4 h-11 w-full rounded-full border border-[#39FF14]/40 bg-[#39FF14]/10 font-bold text-[#39FF14] hover:bg-[#39FF14]/20"
          >
            <Settings className="h-4 w-4" /> Aplicar
          </Button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#11111c] p-6">
          <h2 className="flex items-center gap-2 text-lg font-black text-white">
            <KeyRound className="h-5 w-5 text-[#9D00FF]" /> Segurança
          </h2>
          <div className="mt-4 grid gap-3">
            <Input
              type="password"
              value={senhas.atual}
              onChange={(e) => setSenhas((s) => ({ ...s, atual: e.target.value }))}
              placeholder="Senha atual"
              aria-label="Senha atual"
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#9D00FF]"
            />
            <Input
              type="password"
              value={senhas.nova}
              onChange={(e) => setSenhas((s) => ({ ...s, nova: e.target.value }))}
              placeholder="Nova senha"
              aria-label="Nova senha"
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#9D00FF]"
            />
            <Input
              type="password"
              value={senhas.confirma}
              onChange={(e) => setSenhas((s) => ({ ...s, confirma: e.target.value }))}
              placeholder="Confirme nova senha"
              aria-label="Confirme nova senha"
              className="h-11 border-white/15 bg-black/40 focus-visible:border-[#9D00FF]"
            />
          </div>
          <Button
            type="button"
            onClick={alterarSenha}
            className="mt-4 h-11 w-full rounded-full bg-gradient-to-r from-[#9D00FF] to-[#00CCFF] font-black text-white hover:opacity-90"
          >
            Alterar senha do admin
          </Button>
        </div>
      </section>

      <footer className="mt-8 rounded-3xl border border-white/10 bg-[#11111c] px-6 py-5 text-center text-sm text-white/45">
        ✅ Du Crazy Play — Painel Administrativo v2.0
      </footer>
    </div>
  )
}
