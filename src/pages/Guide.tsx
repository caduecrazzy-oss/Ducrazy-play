import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, HelpCircle, Link2, MessageCircle, Play, Server, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/brand/Mascot'

const passos = [
  {
    numero: '1',
    titulo: 'Abra o aplicativo',
    texto:
      'Abra o Du Crazy Play no celular, no computador ou na TV. Na tela inicial você vê o logo e o campo de conexão.',
    icone: <Smartphone className="h-5 w-5" />,
    cor: '#39FF14',
  },
  {
    numero: '2',
    titulo: 'Escolha como conectar',
    texto:
      'Toque em "Lista M3U" e cole o link da sua lista, ou toque em "Xtream Codes" e preencha Servidor, Usuário e Senha.',
    icone: <Server className="h-5 w-5" />,
    cor: '#9D00FF',
  },
  {
    numero: '3',
    titulo: 'Toque em "Carregar Lista"',
    texto:
      'Pronto! A biblioteca abre com tudo o que você tem acesso: canais ao vivo, filmes e séries.',
    icone: <Link2 className="h-5 w-5" />,
    cor: '#00CCFF',
  },
  {
    numero: '4',
    titulo: 'Navegue e assista',
    texto:
      'Use os filtros e a busca para achar o que quiser. Toque no item para abrir o player e assistir.',
    icone: <Play className="h-5 w-5" />,
    cor: '#39FF14',
  },
]

const dicas = [
  'Confira se o link da M3U ou os dados do servidor estão corretos, inclusive a porta.',
  'As credenciais ficam salvas só no seu aparelho. Se trocar de celular, é só digitar de novo.',
  'Se o vídeo não tocar, tente sair da biblioteca e carregar a lista outra vez.',
  'Funciona bem no celular, no tablet, no computador e na TV. Dica: no celular, gire a tela para assistir.',
]

export default function Guide() {
  return (
    <div className="relative">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_-10%,rgba(57,255,20,0.16),transparent_50%),radial-gradient(circle_at_90%_20%,rgba(157,0,255,0.22),transparent_55%)]" />

      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition hover:text-[#39FF14]"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar ao início
        </Link>

        <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#39FF14]/30 bg-[#39FF14]/10 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-[#39FF14] uppercase">
              <HelpCircle className="h-3.5 w-3.5" /> Guia rápido
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">Como usar</h1>
            <p className="mt-3 text-base leading-relaxed text-white/60">
              Em poucos passos você está assistindo. Siga o passo a passo abaixo — leva menos de um minuto.
            </p>
          </div>
          <Mascot uid="guide" className="w-40 shrink-0 drop-shadow-[0_0_35px_rgba(57,255,20,0.28)] sm:w-52" />
        </div>

        <div className="mt-10 grid gap-4">
          {passos.map((p) => (
            <div
              key={p.numero}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#11111c] p-5 transition hover:border-white/20 sm:items-center sm:p-6"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-black text-[#0A0A12]"
                style={{ background: p.cor, boxShadow: `0 0 22px ${p.cor}55` }}
              >
                {p.numero}
              </span>
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                  {p.titulo}
                  <span style={{ color: p.cor }} aria-hidden="true">
                    {p.icone}
                  </span>
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60 sm:text-base">{p.texto}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#11111c] p-6">
          <h2 className="text-lg font-bold text-white">Dicas rápidas</h2>
          <ul className="mt-3 space-y-2">
            {dicas.map((d) => (
              <li key={d} className="flex gap-2 text-sm leading-relaxed text-white/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39FF14]" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 rounded-2xl border border-[#9D00FF]/30 bg-[#9D00FF]/10 p-6 text-center">
          <MessageCircle className="mx-auto h-7 w-7 text-[#9D00FF]" />
          <h2 className="mt-3 text-xl font-black text-white">Precisa de ajuda?</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Fale com a gente no WhatsApp. Nosso time responde rapidinho.
          </p>
          <a
            href="https://wa.me/5511939484318"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#39FF14] px-5 py-2.5 text-sm font-black text-[#0A0A12] shadow-[0_0_24px_rgba(57,255,20,0.30)] transition hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" /> (11) 93948-4318
          </a>
          <p className="mt-3 text-xs text-white/40">Atendimento de segunda a sábado, das 9h às 20h.</p>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/">
            <Button className="h-11 w-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] font-black text-[#0A0A12] hover:opacity-90 sm:w-auto">
              Abrir o aplicativo <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/biblioteca">
            <Button
              variant="outline"
              className="h-11 w-full rounded-full border-white/20 font-bold text-white hover:bg-white/10 sm:w-auto"
            >
              Ir para a biblioteca
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
