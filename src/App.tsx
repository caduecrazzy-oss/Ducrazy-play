import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import Home from '@/pages/Home'
import Library from '@/pages/Library'
import Player from '@/pages/Player'
import About from '@/pages/About'
import Legal from '@/pages/Legal'
import Guide from '@/pages/Guide'
import Messages from '@/pages/Messages'
import Admin from '@/pages/Admin'

export default function App() {
  return (
    <div className="min-h-svh bg-[#0A0A12] text-white">
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/biblioteca" element={<Library />} />
          <Route path="/player/:id" element={<Player />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/aviso-legal" element={<Legal />} />
          <Route path="/como-usar" element={<Guide />} />
          <Route path="/mensagens" element={<Messages />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <SiteFooter />
      <Toaster position="bottom-right" theme="dark" richColors />
    </div>
  )
}
