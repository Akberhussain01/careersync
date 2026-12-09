import type { AuthUser } from './types'

interface LocalAccountRecord extends AuthUser {
  salt: string
  passwordHash: string
  createdAt: string
}

const ACCOUNTS_KEY = 'careersync.local.accounts'
const SESSION_KEY = 'careersync.local.session'

function readAccounts(): LocalAccountRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : []
    return Array.isArray(parsed) ? (parsed as LocalAccountRecord[]) : []
  } catch {
    return []
  }
}

function writeAccounts(accounts: LocalAccountRecord[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

function randomSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

async function hashPassword(password: string, salt: string) {
  if (!crypto.subtle) {
    throw new Error('Accounts need a secure context (https or localhost) in this browser.')
  }
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${salt}:${password}`),
  )
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

function toUser(account: LocalAccountRecord): AuthUser {
  return { id: account.id, email: account.email, name: account.name }
}

export function currentLocalUser(): AuthUser | null {
  const id = localStorage.getItem(SESSION_KEY)
  if (!id) return null
  const account = readAccounts().find((a) => a.id === id)
  return account ? toUser(account) : null
}

export function clearLocalSession() {
  localStorage.removeItem(SESSION_KEY)
}

export async function signUpLocal(
  name: string,
  email: string,
  password: string,
): Promise<AuthUser> {
  const normalized = email.trim().toLowerCase()
  const accounts = readAccounts()
  if (accounts.some((a) => a.email === normalized)) {
    throw new Error('An account with this email already exists on this device. Sign in instead.')
  }
  const salt = randomSalt()
  const account: LocalAccountRecord = {
    id: crypto.randomUUID(),
    email: normalized,
    name: name.trim() || normalized.split('@')[0],
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: new Date().toISOString(),
  }
  writeAccounts([...accounts, account])
  localStorage.setItem(SESSION_KEY, account.id)
  return toUser(account)
}

export async function signInLocal(email: string, password: string): Promise<AuthUser> {
  const normalized = email.trim().toLowerCase()
  const account = readAccounts().find((a) => a.email === normalized)
  if (!account) {
    throw new Error('No account with that email on this device. Create an account instead.')
  }
  const attempt = await hashPassword(password, account.salt)
  if (attempt !== account.passwordHash) {
    throw new Error('Incorrect password — try again.')
  }
  localStorage.setItem(SESSION_KEY, account.id)
  return toUser(account)
}
