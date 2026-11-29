import type { Catalog, Category, Channel, XtreamConfig } from './types'

export function normalizeServer(server: string) {
  let s = server.trim()
  if (!s) return ''
  if (!/^https?:\/\//i.test(s)) s = `http://${s}`
  return s.replace(/\/+$/, '')
}

async function apiGet<T>(config: XtreamConfig, params: Record<string, string>): Promise<T> {
  const url = new URL(`${normalizeServer(config.server)}/player_api.php`)
  Object.entries({ username: config.username, password: config.password, ...params }).forEach(([k, v]) =>
    url.searchParams.set(k, v),
  )
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`Servidor respondeu ${res.status}`)
  return (await res.json()) as T
}

function baseOf(config: XtreamConfig) {
  return `${normalizeServer(config.server)}/player_api.php?username=${encodeURIComponent(
    config.username,
  )}&password=${encodeURIComponent(config.password)}`
}

function liveUrl(config: XtreamConfig, id: string) {
  return `${baseOf(config)}&action=get_live_stream&stream_id=${id}&extension=ts`
}

function vodUrl(config: XtreamConfig, id: string, extension = 'mp4') {
  const s = normalizeServer(config.server)
  return `${s}/movie/${encodeURIComponent(config.username)}/${encodeURIComponent(config.password)}/${id}.${extension}`
}

function seriesUrl(config: XtreamConfig, id: string, extension = 'mp4') {
  const s = normalizeServer(config.server)
  return `${s}/series/${encodeURIComponent(config.username)}/${encodeURIComponent(config.password)}/${id}.${extension}`
}

/** Carrega categorias e itens de uma fonte Xtream Codes. */
export async function loadXtreamCatalog(config: XtreamConfig): Promise<Catalog> {
  const [liveCats, vodCats, seriesCats] = await Promise.all([
    apiGet<any[]>(config, { action: 'get_live_categories' }).catch(() => []),
    apiGet<any[]>(config, { action: 'get_vod_categories' }).catch(() => []),
    apiGet<any[]>(config, { action: 'get_series_categories' }).catch(() => []),
  ])

  const categories: Category[] = [
    ...liveCats.map((c) => ({ id: `live-${c.category_id}`, name: c.category_name, kind: 'live' as const })),
    ...vodCats.map((c) => ({ id: `vod-${c.category_id}`, name: c.category_name, kind: 'vod' as const })),
    ...seriesCats.map((c) => ({ id: `series-${c.category_id}`, name: c.category_name, kind: 'series' as const })),
  ]

  const items: Channel[] = []

  const liveStreams = await apiGet<any[]>(config, { action: 'get_live_streams' }).catch(() => [])
  liveStreams.forEach((s) => {
    items.push({
      id: `live-${s.stream_id}`,
      name: s.name || `Canal ${s.stream_id}`,
      logo: s.stream_icon || undefined,
      group: s.category_id,
      categoryId: `live-${s.category_id}`,
      categoryName: liveCats.find((c) => c.category_id === s.category_id)?.category_name,
      url: liveUrl(config, s.stream_id),
      kind: 'live',
      plot: s.epg_title || undefined,
    })
  })

  const vodStreams = await apiGet<any[]>(config, { action: 'get_vod_streams' }).catch(() => [])
  vodStreams.forEach((s) => {
    items.push({
      id: `vod-${s.stream_id}`,
      name: s.name || `Filme ${s.stream_id}`,
      logo: s.stream_icon || undefined,
      categoryId: `vod-${s.category_id}`,
      categoryName: vodCats.find((c) => c.category_id === s.category_id)?.category_name,
      url: vodUrl(config, s.stream_id, s.container_extension || 'mp4'),
      containerExtension: s.container_extension || 'mp4',
      kind: 'vod',
      plot: s.plot || undefined,
    })
  })

  const seriesList = await apiGet<any[]>(config, { action: 'get_series' }).catch(() => [])
  for (const s of seriesList) {
    const info = await apiGet<any>(config, { action: 'get_series_info', series_id: s.series_id }).catch(() => null)
    const seasons = info?.episodes ? Object.keys(info.episodes) : []
    seasons.forEach((season) => {
      const eps = info.episodes[season] || []
      eps.forEach((ep: any) => {
        items.push({
          id: `series-${s.series_id}-${season}-${ep.id}`,
          name: `${s.name} - S${season}E${ep.episode_num ?? ep.id}`,
          logo: s.cover || undefined,
          categoryId: `series-${s.category_id}`,
          categoryName: seriesCats.find((c) => c.category_id === s.category_id)?.category_name,
          url: seriesUrl(config, ep.id, ep.container_extension || 'mp4'),
          containerExtension: ep.container_extension || 'mp4',
          kind: 'series',
          season: Number(season),
          episode: ep.episode_num,
          plot: s.plot || undefined,
        })
      })
    })
  }

  const serverInfo = await apiGet<any>(config, { action: 'get_server_info' }).catch(() => undefined)
  const userInfo = await apiGet<any>(config, { action: 'get_user_info' }).catch(() => undefined)

  return { categories, items, serverInfo, userInfo }
}

/** URL do player HTML5 nativo do servidor, usado como alternativa ao video tag. */
export function html5PlayerUrl(config: XtreamConfig, streamUrl: string) {
  const s = normalizeServer(config.server)
  return `${s}/player_html5.php?username=${encodeURIComponent(config.username)}&password=${encodeURIComponent(
    config.password,
  )}&stream=${encodeURIComponent(streamUrl)}&type=m3u8`
}
