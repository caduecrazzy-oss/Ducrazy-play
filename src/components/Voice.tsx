import { useCallback, useEffect, useRef, useState } from 'react'
import { Mic, Search, Volume2 } from 'lucide-react'

/* ------------------------------------------------------------------ */
/* Utilidades de fala (síntese de voz)                                  */
/* ------------------------------------------------------------------ */

const PHRASE_GREETING = 'Olá! Sou do CrazyPlay. O que você quer assistir?'

function temSintese() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** Fala a mensagem e devolve se a fala foi iniciada. */
function falar(
  mensagem: string,
  aoIniciar?: () => void,
  aoTerminar?: () => void,
): boolean {
  if (!temSintese()) return false
  try {
    window.speechSynthesis.cancel()
    const fala = new SpeechSynthesisUtterance(mensagem)
    fala.lang = 'pt-BR'
    fala.volume = 1
    fala.rate = 1
    fala.pitch = 1.1 // voz mais animada
    if (aoIniciar) fala.onstart = aoIniciar
    if (aoTerminar) fala.onend = aoTerminar
    window.speechSynthesis.speak(fala)
    return true
  } catch {
    return false
  }
}

/* ------------------------------------------------------------------ */
/* Saudação por voz                                                     */
/* ------------------------------------------------------------------ */

function saudacaoDoDia() {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

export function VoiceGreeting() {
  const [texto, setTexto] = useState('')
  const [falando, setFalando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const iniciado = useRef(false)

  useEffect(() => {
    setTexto(`${saudacaoDoDia()}! Bem-vindo ao Du Crazy Play, seu player de streaming.`)
  }, [])

  const falarSaudacao = useCallback((mostrarNaTela: boolean) => {
    setErro(null)
    if (!temSintese()) {
      setErro('Seu navegador não oferece leitura em voz.')
      return
    }
    if (mostrarNaTela) setTexto(PHRASE_GREETING)
    const ok = falar(PHRASE_GREETING, () => setFalando(true), () => setFalando(false))
    if (!ok) setErro('Seu navegador não conseguiu tocar a saudação.')
  }, [])

  // Quando a página carrega, o app fala sozinho (após 800 ms).
  useEffect(() => {
    if (iniciado.current) return
    iniciado.current = true
    const timer = window.setTimeout(() => {
      const ok = falar(PHRASE_GREETING, () => setFalando(true), () => setFalando(false))
      if (!ok) {
        setErro('Seu navegador não conseguiu tocar a saudação. Toque no botão para ouvir.')
      }
    }, 800)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p id="saudacao-texto" className="text-sm leading-relaxed text-white/75">
        {texto || 'Carregando a saudação...'}
      </p>
      <button
        id="btn-ativar-voz"
        type="button"
        onClick={() => falarSaudacao(true)}
        className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] px-4 py-2 text-xs font-black text-[#0A0A12] shadow-[0_0_20px_rgba(57,255,20,0.25)] transition hover:opacity-90"
      >
        <Volume2 className="h-4 w-4" />
        {falando ? 'Falando...' : 'Ouvir Du Crazy Play'}
      </button>
      {erro && <p className="mt-2 text-xs text-amber-300">{erro}</p>}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Busca com voz                                                        */
/* ------------------------------------------------------------------ */

export function VoiceSearch({
  value,
  onChange,
  placeholder = 'Digite ou fale o que deseja assistir...',
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  const [status, setStatus] = useState('')
  const [ouvindo, setOuvindo] = useState(false)
  const [suporta, setSuporta] = useState(true)
  const ref = useRef<SpeechRecognition | null>(null)
  const statusTimer = useRef<number | null>(null)

  useEffect(() => {
    const tem =
      typeof window !== 'undefined' &&
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
    setSuporta(tem)
    if (!tem) setStatus('Atualize o navegador para usar comandos de voz.')
    return () => {
      ref.current?.abort()
      ref.current = null
      if (statusTimer.current) window.clearTimeout(statusTimer.current)
    }
  }, [])

  const limparStatus = (ms = 4000) => {
    if (statusTimer.current) window.clearTimeout(statusTimer.current)
    statusTimer.current = window.setTimeout(() => setStatus(''), ms)
  }

  const iniciar = () => {
    if (!suporta) {
      setStatus('Atualize o navegador para usar comandos de voz.')
      return
    }
    if (ouvindo) {
      ref.current?.stop()
      return
    }

    const Construtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition })
        .webkitSpeechRecognition

    if (!Construtor) {
      setStatus('Atualize o navegador para usar comandos de voz.')
      return
    }

    // O app convida a falar antes de abrir o microfone.
    falar('Estou ouvindo. Diga o nome de um canal, filme ou série.')

    const reconhecimento = new Construtor()
    reconhecimento.lang = 'pt-BR'
    reconhecimento.continuous = false
    reconhecimento.interimResults = false

    reconhecimento.onstart = () => {
      setOuvindo(true)
      setStatus('Estou ouvindo... Diga o que quer assistir!')
    }

    reconhecimento.onresult = (event) => {
      const transcrito = event.results[0]?.[0]?.transcript?.trim() ?? ''
      if (!transcrito) {
        setStatus('Não entendi. Tente novamente.')
        limparStatus()
        return
      }
      onChange(transcrito)
      setStatus(`Você disse: "${transcrito}"`)
      // Responde de volta e executa a busca.
      window.setTimeout(() => {
        falar(`Buscando por ${transcrito}`)
        setStatus(`Buscando por "${transcrito}"`)
        limparStatus()
      }, 600)
    }

    reconhecimento.onend = () => {
      setOuvindo(false)
      limparStatus()
    }

    reconhecimento.onerror = (event) => {
      setOuvindo(false)
      if (event.error === 'not-allowed') {
        setStatus('Permita acesso ao microfone.')
        falar('Preciso de permissão para ouvir você. Ative o microfone nas configurações.')
      } else {
        setStatus('Não entendi. Tente novamente.')
        falar('Desculpe, não entendi. Pode repetir, por favor?')
      }
      limparStatus()
    }

    ref.current = reconhecimento
    try {
      window.setTimeout(() => {
        try {
          reconhecimento.start()
        } catch {
          setStatus('Não foi possível iniciar o microfone.')
          setOuvindo(false)
        }
      }, 800)
    } catch {
      setStatus('Não foi possível iniciar o microfone.')
    }
  }

  const buscar = () => {
    const termo = value.trim()
    if (!termo) {
      setStatus('Digite ou fale o que deseja assistir.')
      limparStatus()
      return
    }
    setStatus(`Buscando por "${termo}"`)
    limparStatus()
  }

  return (
    <div>
      <div className="relative flex items-center gap-2">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-white/35" />
        <input
          id="campo-busca"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') buscar()
          }}
          placeholder={placeholder}
          className="h-11 w-full rounded-full border border-white/12 bg-black/40 pr-24 pl-9 text-sm outline-none transition focus:border-[#39FF14]"
        />
        {suporta && (
          <button
            id="btn-busca-voz"
            type="button"
            onClick={iniciar}
            title="Fale agora"
            aria-label="Falar o que deseja assistir"
            className={`absolute right-11 grid h-8 w-8 place-items-center rounded-full transition ${
              ouvindo
                ? 'bg-[#39FF14] text-[#0A0A12] animate-pulse'
                : 'text-white/55 hover:text-[#39FF14]'
            }`}
          >
            <Mic className="h-4 w-4" />
          </button>
        )}
        <button
          id="btn-busca"
          type="button"
          onClick={buscar}
          className="absolute right-1.5 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-r from-[#39FF14] to-[#00CCFF] text-[#0A0A12] transition hover:opacity-90"
          aria-label="Buscar"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
      <div id="status-voz" className="mt-1.5 min-h-4 px-1 text-xs text-white/45">
        {status}
      </div>
    </div>
  )
}
