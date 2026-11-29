import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Catalog, SourceConfig } from './types'

const STORAGE_KEY = 'ducrazy.config'
const CATALOG_KEY = 'ducrazy.catalog'

type SessionValue = {
  config: SourceConfig | null
  catalog: Catalog | null
  loading: boolean
  error: string | null
  signIn: (config: SourceConfig) => Promise<void>
  signOut: () => void
}

const SessionContext = createContext<SessionValue | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SourceConfig | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as SourceConfig) : null
    } catch {
      return null
    }
  })
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const signIn = async (next: SourceConfig) => {
    setLoading(true)
    setError(null)
    try {
      const { loadXtreamCatalog } = await import('./xtream')
      const { loadM3uCatalog } = await import('./m3u')
      const data = next.type === 'xtream' ? await loadXtreamCatalog(next) : await loadM3uCatalog(next.url)
      setCatalog(data)
      setConfig(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      localStorage.setItem(CATALOG_KEY, JSON.stringify(data))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Falha ao carregar a lista'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const signOut = () => {
    setConfig(null)
    setCatalog(null)
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(CATALOG_KEY)
  }

  useEffect(() => {
    if (!config || catalog) return
    try {
      const raw = localStorage.getItem(CATALOG_KEY)
      if (raw) {
        setCatalog(JSON.parse(raw) as Catalog)
        return
      }
    } catch {
      /* ignora cache invalido */
    }
    void signIn(config).catch(() => undefined)
  }, [config, catalog])

  const value = useMemo(
    () => ({ config, catalog, loading, error, signIn, signOut }),
    [config, catalog, loading, error],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession precisa estar dentro de SessionProvider')
  return ctx
}
