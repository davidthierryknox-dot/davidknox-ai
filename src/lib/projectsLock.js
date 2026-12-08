// Decrypts the project list in the browser. The list is stored encrypted
// (scripts/lock-data.mjs), so nobody can read it from the page source or the
// repository without the passphrase. A wrong passphrase makes decrypt throw.

import locked from '../data/projects.locked.json'

const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))

export async function unlockProjects(passphrase) {
  const enc = new TextEncoder()
  const base = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase.trim().toLowerCase()),
    'PBKDF2',
    false,
    ['deriveKey']
  )
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: fromB64(locked.salt), iterations: locked.iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  )
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(locked.iv) }, key, fromB64(locked.data))
  return JSON.parse(new TextDecoder().decode(plain))
}
