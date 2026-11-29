import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#07070d]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Logo showTagline={false} className="[&_p]:!text-xl" />
          <nav className="flex flex-wrap gap-4 text-sm text-white/60">
            <Link to="/" className="transition hover:text-[#39FF14]">
              Início
            </Link>
            <Link to="/biblioteca" className="transition hover:text-[#39FF14]">
              Biblioteca
            </Link>
            <Link to="/sobre" className="transition hover:text-[#39FF14]">
              Sobre
            </Link>
            <Link to="/como-usar" className="transition hover:text-[#39FF14]">
              Como usar
            </Link>
            <Link to="/mensagens" className="transition hover:text-[#39FF14]">
              Mensagens
            </Link>
            <Link to="/aviso-legal" className="transition hover:text-[#39FF14]">
              Aviso Legal
            </Link>
            <Link to="/admin" className="transition hover:text-[#39FF14]">
              Painel Admin
            </Link>
          </nav>
        </div>

        <div className="rounded-2xl border border-[#9D00FF]/25 bg-[#9D00FF]/5 p-5">
          <p className="text-xs font-bold tracking-[0.2em] text-[#9D00FF] uppercase">Aviso legal</p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            AVISO: Este aplicativo é um reprodutor de mídia independente. Não fornecemos, hospedamos nem distribuímos
            conteúdo de terceiros. É responsabilidade do usuário obter legalmente o acesso ao conteúdo que deseja
            assistir.
          </p>
        </div>

        <p className="text-xs text-white/35">
          © {new Date().getFullYear()} Du Crazy Play. Feito com tecnologia de outro planeta.
        </p>
      </div>
    </footer>
  )
}
