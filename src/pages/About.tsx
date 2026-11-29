import { Link } from 'react-router-dom'
import { Mail, MessageCircle, ShieldCheck, Tv } from 'lucide-react'
import { Mascot } from '@/components/brand/Mascot'

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-[11px] font-bold tracking-[0.35em] text-[#39FF14] uppercase">Sobre</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Du Crazy Play é um reprodutor de mídia independente
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60">
            O Du Crazy Play nasceu para ser simples: você conecta a sua fonte (lista M3U ou credenciais Xtream Codes) e
            acompanha canais ao vivo, filmes e séries em uma interface leve, rápida e sem complicação. Funciona bem em
            celular, tablet, computador e TV.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#11111c] p-6">
              <ShieldCheck className="h-6 w-6 text-[#39FF14]" />
              <h2 className="mt-3 text-base font-bold text-white">Privacidade</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                As informações de conexão ficam armazenadas apenas no seu navegador. Nenhum dado de conta é enviado para
                os nossos servidores.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#11111c] p-6">
              <Tv className="h-6 w-6 text-[#9D00FF]" />
              <h2 className="mt-3 text-base font-bold text-white">Multi-dispositivo</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                Layout responsivo pensado para telas pequenas e para TVs, com controles grandes e foco visível na
                navegação.
              </p>
            </div>
          </div>

          <h2 className="mt-10 text-2xl font-black text-white">Contato</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href="mailto:contato@ducrazyplay.app"
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#11111c] p-5 transition hover:border-[#39FF14]/50"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#39FF14]/10 text-[#39FF14]">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-white">E-mail</span>
                <span className="block text-xs text-white/55">contato@ducrazyplay.app</span>
              </span>
            </a>
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#11111c] p-5 transition hover:border-[#9D00FF]/50"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#9D00FF]/10 text-[#9D00FF]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-white">WhatsApp</span>
                <span className="block text-xs text-white/55">Suporte e dúvidas</span>
              </span>
            </a>
          </div>

          <Link
            to="/"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] px-6 py-3 text-sm font-bold text-[#0A0A12]"
          >
            Conectar uma fonte
          </Link>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Mascot uid="sobre" className="w-full max-w-xs drop-shadow-[0_0_40px_rgba(57,255,20,0.30)]" />
        </div>
      </div>
    </div>
  )
}
