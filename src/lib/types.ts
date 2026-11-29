export type StreamKind = 'live' | 'vod' | 'series'

export type Channel = {
  id: string
  name: string
  logo?: string
  group?: string
  url: string
  kind: StreamKind
  categoryId?: string
  categoryName?: string
  containerExtension?: string
  season?: number
  episode?: number
  plot?: string
}

export type Category = {
  id: string
  name: string
  kind: StreamKind
}

export type XtreamConfig = {
  type: 'xtream'
  server: string
  username: string
  password: string
}

export type M3uConfig = {
  type: 'm3u'
  url: string
}

export type SourceConfig = XtreamConfig | M3uConfig

export type Catalog = {
  categories: Category[]
  items: Channel[]
  serverInfo?: { url: string; port: string; timezone?: string; server_name?: string }
  userInfo?: { username?: string; exp_date?: string; max_connections?: string }
}
