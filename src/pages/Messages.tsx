import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, Copy, MessageCircle, PartyPopper, RefreshCw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/brand/Mascot'

type Mensagem = {
  id: string
  titulo: string
  descricao: string
  icone: React.ReactNode
  cor: string
  texto: string
}

const mensagens: Mensagem[] = [
  {
    id: 'boas-vindas',
    titulo: 'Boas-vindas ao novo cliente',
    descricao: 'Primeiro contato com quem acabou de assinar. Envie logo após a confirmação do pagamento.',
    icone: <PartyPopper className="h-5 w-5" />,
    cor: '#39FF14',
    texto: `Olá! 👋 Seja muito bem-vindo ao Du Crazy Play!

Seu acesso já está ativo. Para começar a assistir, é só:

1️⃣ Baixe o aplicativo no seu celular, tablet, computador ou TV.
2️⃣ Na tela inicial, cole o link da sua lista M3U ou entre com Servidor, Usuário e Senha (Xtream Codes).
3️⃣ Toque em "Carregar Lista" e explore canais ao vivo, filmes e séries.

📺 Dica: no celular, gire a tela para assistir em tela cheia.

Qualquer dúvida, estou à disposição por aqui. Bomas Vibrações! 🚀`,
  },
  {
    id: 'vencimento',
    titulo: 'Lembrete de vencimento',
    descricao: 'Aviso enviado antes do vencimento do acesso, para evitar cortes e renovações de última hora.',
    icone: <RefreshCw className="h-5 w-5" />,
    cor: '#00CCFF',
    texto: `Olá! ⏰ Passando para lembrar que o seu acesso ao Du Crazy Play vence em breve.

📅 Vencimento: [DATA]
🔑 Usuário: [USUÁRIO]
📡 Servidor: [SERVIDOR]

Para renovar é rapidinho — é só me chamar por aqui que eu te passo as orientações na hora. Assim você continua assistindo sem interrupção.

Até logo! 👋`,
  },
  {
    id: 'suporte',
    titulo: 'Contato / suporte',
    descricao: 'Mensagem curta para quando o cliente precisa falar com o suporte. Use o botão do WhatsApp.',
    icone: <MessageCircle className="h-5 w-5" />,
    cor: '#9D00FF',
    texto: `Olá! 👋 Fale com a gente pelo WhatsApp:

📞 (11) 93948-4318

Atendimento de segunda a sábado, das 9h às 20h. Se puder, mande uma mensagem dizendo seu nome de usuário e o que está precisando — assim resolvemos mais rápido.

Obrigado! 🚀`,
  },
]

function Bloco({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
    } catch {
      const area = document.createElement('textarea')
      area.value = texto
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopiado(true)
    window.setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="mt-5 rounded-2xl border border-white/10 bg-[#0d0d16] p-4 sm:p-5">
      <pre className="max-h-64 overflow-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-white/75">
        {texto}
      </pre>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          onClick={copiar}
          className="h-10 rounded-full bg-[#39FF14] px-4 text-sm font-black text-[#0A0A12] hover:opacity-90"
        >
          {copiado ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copiado ? 'Mensagem copiada' : 'Copiar mensagem'}
        </Button>
        {copiado && <span className="text-xs text-white/50">Pronta para colar no WhatsApp.</span>}
      </div>
    </div>
  )
}

export default function Messages() {
  return (
    <div className="relative">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_-10%,rgba(57,255,20,0.14),transparent_50%),radial-gradient(circle_at_90%_15%,rgba(157,0,255,0.20),transparent_55%)]" />

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition hover:text-[#39FF14]"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar ao início
        </Link>

        <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#9D00FF]/30 bg-[#9D00FF]/10 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-[#9D00FF] uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Para você atender
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">Mensagens prontas</h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/60">
              Três modelos prontos para copiar e enviar aos seus clientes. É só trocar os campos entre colchetes e
              enviar pelo WhatsApp.
            </p>
          </div>
          <Mascot uid="msg" className="w-36 shrink-0 drop-shadow-[0_0_35px_rgba(157,0,255,0.28)] sm:w-48" />
        </div>

        <div className="mt-10 grid gap-6">
          {mensagens.map((m) => (
            <section
              key={m.id}
              className="rounded-2xl border border-white/10 bg-[#11111c] p-5 transition hover:border-white/20 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#0A0A12]"
                  style={{ background: m.cor, boxShadow: `0 0 22px ${m.cor}55` }}
                >
                  {m.icone}
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-white">{m.titulo}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{m.descricao}</p>
                </div>
              </div>
              <Bloco texto={m.texto} />
            </section>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#39FF14]/25 bg-[#39FF14]/5 p-6 text-center">
          <MessageCircle className="mx-auto h-7 w-7 text-[#39FF14]" />
          <h2 className="mt-3 text-xl font-black text-white">Contato direto</h2>
          <p className="mt-2 text-sm text-white/70">Atendimento de segunda a sábado, das 9h às 20h.</p>
          <a
            href="https://wa.me/5511939484318"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#39FF14] px-5 py-2.5 text-sm font-black text-[#0A0A12] shadow-[0_0_24px_rgba(57,255,20,0.30)] transition hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" /> (11) 93948-4318
          </a>
        </div>
      </div>
    </div>
  )
}
