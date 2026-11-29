import { Link, NavLink } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { useSession } from '@/lib/session'
import { LogOut, Radio } from 'lucide-react'

export function SiteHeader() {
  const { config, signOut } = useSession()

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-1.5 text-sm font-semibold transition ${
      isActive ? 'bg-[#39FF14]/15 text-[#39FF14]' : 'text-white/65 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A0A12]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="shrink-0">
          <Logo showTagline={false} className="[&_p]:!text-lg [&_svg]:!h-10 [&_svg]:!w-10" />
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Início
          </NavLink>
          <NavLink to="/biblioteca" className={linkClass}>
            Biblioteca
          </NavLink>
          <NavLink to="/sobre" className={linkClass}>
            Sobre
          </NavLink>
          <NavLink to="/como-usar" className={linkClass}>
            Como usar
          </NavLink>
          <NavLink to="/mensagens" className={linkClass}>
            Mensagens
          </NavLink>
          <NavLink to="/aviso-legal" className={linkClass}>
            Legal
          </NavLink>
          {config && (
            <button
              type="button"
              onClick={signOut}
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:border-[#9D00FF]/60 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          )}
        </nav>
      </div>
      {config && (
        <div className="border-t border-white/5 bg-[#39FF14]/5">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-1.5 text-[11px] text-white/55 sm:px-6">
            <Radio className="h-3 w-3 text-[#39FF14]" />
            Conectado via {config.type === 'xtream' ? 'Xtream Codes' : 'lista M3U'} — {config.type === 'xtream' ? config.server : config.url}
          </div>
        </div>
      )}
    </header>
  )
}
