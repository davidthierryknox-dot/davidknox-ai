// Encrypts the project list so the public repository and the live site only
// ever hold ciphertext. The site decrypts it in the visitor's browser once
// they enter the passphrase (see src/lib/projectsLock.js).
//
// AES-256-GCM, with the key derived from the passphrase by PBKDF2-SHA-256.
// The passphrase is trimmed and lower-cased on both sides, so visitors can
// type it with stray spaces or capitals.

import { webcrypto as crypto } from 'crypto'

export const ITERATIONS = 600000

const toB64 = (bytes) => Buffer.from(bytes).toString('base64')

export const normalise = (passphrase) => passphrase.trim().toLowerCase()

export async function encryptJson(value, passphrase) {
  if (!passphrase) throw new Error('A passphrase is required.')
  const enc = new TextEncoder()
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const base = await crypto.subtle.importKey('raw', enc.encode(normalise(passphrase)), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt']
  )
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(value)))
  return {
    v: 1,
    kdf: 'PBKDF2-SHA-256',
    iterations: ITERATIONS,
    cipher: 'AES-256-GCM',
    salt: toB64(salt),
    iv: toB64(iv),
    data: toB64(new Uint8Array(data)),
  }
}
