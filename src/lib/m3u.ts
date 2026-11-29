import type { Catalog, Category, Channel } from './types'

/** Le e interpreta uma lista M3U/M3U8 simples. */
export async function loadM3uCatalog(url: string): Promise<Catalog> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Não foi possível ler a lista (${res.status})`)
  const text = await res.text()

  const lines = text.split(/\r?\n/)
  const items: Channel[] = []
  const groupMap = new Map<string, string>()

  let pending: { name: string; group: string; logo?: string } | null = null
  let index = 0

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('#EXTINF')) {
      const name = line.split(',').slice(1).join(',').trim() || `Item ${index + 1}`
      const groupMatch = /group-title="([^"]*)"/i.exec(line)
      const logoMatch = /tvg-logo="([^"]*)"/i.exec(line)
      pending = { name, group: groupMatch?.[1] || 'Sem categoria', logo: logoMatch?.[1] || undefined }
      continue
    }
    if (line.startsWith('#')) continue
    if (pending) {
      index += 1
      const group = pending.group
      groupMap.set(group, group)
      items.push({
        id: `m3u-${index}`,
        name: pending.name,
        logo: pending.logo,
        group,
        categoryId: `m3u-cat-${group}`,
        categoryName: group,
        url: line,
        kind: 'live',
      })
      pending = null
    }
  }

  const categories: Category[] = Array.from(groupMap.keys()).map((name) => ({
    id: `m3u-cat-${name}`,
    name,
    kind: 'live',
  }))

  return { categories, items, serverInfo: { url, port: '' } }
}
