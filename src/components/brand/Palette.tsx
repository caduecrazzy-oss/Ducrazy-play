export type Cor = {
  nome: string
  hex: string
  rgb: string
  uso: string
}

export const paleta: Cor[] = [
  {
    nome: 'Verde Neon',
    hex: '#39FF14',
    rgb: 'rgb(57, 255, 20)',
    uso: 'Cor principal da marca. Destaques, acoes e brilho do mascote.',
  },
  {
    nome: 'Roxo Eletrico',
    hex: '#9D00FF',
    rgb: 'rgb(157, 0, 255)',
    uso: 'Estrutura da nave, gradientes e detalhes de energia.',
  },
  {
    nome: 'Azul Brillante',
    hex: '#00CCFF',
    rgb: 'rgb(0, 204, 255)',
    uso: 'Vidros da cupula, links e informacoes secundarias.',
  },
  {
    nome: 'Fundo Escuro',
    hex: '#0A0A12',
    rgb: 'rgb(10, 10, 18)',
    uso: 'Fundo oficial da marca e base de todas as aplicacoes.',
  },
]

export function Palette() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {paleta.map((cor) => (
        <div
          key={cor.hex}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-[#11111c] transition hover:border-white/25"
        >
          <div
            className="h-28 w-full"
            style={{ backgroundColor: cor.hex, boxShadow: `inset 0 -30px 50px rgba(0,0,0,0.35)` }}
          />
          <div className="p-4">
            <p className="text-sm font-bold text-white">{cor.nome}</p>
            <p className="mt-1 font-mono text-sm tracking-wider text-[#39FF14]">{cor.hex}</p>
            <p className="mt-1 font-mono text-[11px] text-white/40">{cor.rgb}</p>
            <p className="mt-2 text-xs leading-relaxed text-white/55">{cor.uso}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
