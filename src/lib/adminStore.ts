// Armazenamento local do Painel Administrativo do Du Crazy Play.
// Tudo fica no navegador (localStorage) enquanto o projeto não tiver Supabase vinculado.

export type AdminUser = {
  id: string
  nome: string
  contato: string
  servidor: string
  login: string
  senha: string
  validade: string // YYYY-MM-DD
  bloqueado: boolean
  criadoEm: string
}

export type AvisoTipo = 'comunicado' | 'atualizacao' | 'novidade' | 'manutencao' | 'urgente'

export type Aviso = {
  id: string
  tipo: AvisoTipo
  titulo: string
  mensagem: string
  destaque: boolean
  notificarTodos: boolean
  criadoEm: string
}

export type AdminSettings = {
  whatsapp: string
  grupo: string
  modoManutencao: boolean
}

export type AdminCredentials = {
  email: string
  senha: string
}

const USERS_KEY = 'ducrazy.admin.users'
const AVISOS_KEY = 'ducrazy.admin.avisos'
const SETTINGS_KEY = 'ducrazy.admin.settings'
const CREDS_KEY = 'ducrazy.admin.creds'
const SESSION_KEY = 'ducrazy.admin.session'

const DEFAULT_CREDS: AdminCredentials = { email: 'Ducrazyplay@gmail.com', senha: 'ducrazy123' }

const DEFAULT_SETTINGS: AdminSettings = {
  whatsapp: '+55 11 93948-4318',
  grupo: '',
  modoManutencao: false,
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* armazenamento indisponível */
  }
}

export function getCredentials(): AdminCredentials {
  return read<AdminCredentials>(CREDS_KEY, DEFAULT_CREDS)
}

export function updateCredentials(email: string, senha: string) {
  write(CREDS_KEY, { email, senha })
}

export function loginAdmin(email: string, senha: string): boolean {
  const creds = getCredentials()
  const ok = creds.email.toLowerCase() === email.trim().toLowerCase() && creds.senha === senha
  if (ok) write(SESSION_KEY, { email: creds.email, em: Date.now() })
  return ok
}

export function isAdminLogged(): boolean {
  return Boolean(read<{ email: string; em: number } | null>(SESSION_KEY, null))
}

export function logoutAdmin() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignora */
  }
}

export function getUsers(): AdminUser[] {
  return read<AdminUser[]>(USERS_KEY, [])
}

export function saveUsers(users: AdminUser[]) {
  write(USERS_KEY, users)
}

export function addUser(user: Omit<AdminUser, 'id' | 'criadoEm'>): AdminUser[] {
  const next: AdminUser = { ...user, id: crypto.randomUUID(), criadoEm: new Date().toISOString() }
  const users = [next, ...getUsers()]
  saveUsers(users)
  return users
}

export function updateUser(id: string, patch: Partial<AdminUser>): AdminUser[] {
  const users = getUsers().map((u) => (u.id === id ? { ...u, ...patch } : u))
  saveUsers(users)
  return users
}

export function removeUser(id: string): AdminUser[] {
  const users = getUsers().filter((u) => u.id !== id)
  saveUsers(users)
  return users
}

export function getAvisos(): Aviso[] {
  return read<Aviso[]>(AVISOS_KEY, [])
}

export function addAviso(aviso: Omit<Aviso, 'id' | 'criadoEm'>): Aviso[] {
  const next: Aviso = { ...aviso, id: crypto.randomUUID(), criadoEm: new Date().toISOString() }
  const avisos = [next, ...getAvisos()]
  write(AVISOS_KEY, avisos)
  return avisos
}

export function removeAviso(id: string): Aviso[] {
  const avisos = getAvisos().filter((a) => a.id !== id)
  write(AVISOS_KEY, avisos)
  return avisos
}

export function getSettings(): AdminSettings {
  return read<AdminSettings>(SETTINGS_KEY, DEFAULT_SETTINGS)
}

export function saveSettings(settings: AdminSettings) {
  write(SETTINGS_KEY, settings)
}

export function isVencido(user: AdminUser): boolean {
  if (!user.validade) return false
  const fim = new Date(`${user.validade}T23:59:59`)
  return fim.getTime() < Date.now()
}

export function statusOf(user: AdminUser): 'ativo' | 'bloqueado' | 'vencido' {
  if (user.bloqueado) return 'bloqueado'
  if (isVencido(user)) return 'vencido'
  return 'ativo'
}

export function formatarData(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  } catch {
    return iso
  }
}
