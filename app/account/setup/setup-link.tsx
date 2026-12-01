'use client'

import { FormEvent, useEffect, useState } from 'react'

export function CustomerSetupLink() {
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const match = /^#token=([a-f0-9]{64})$/i.exec(window.location.hash)
    if (match) setToken(match[1].toLowerCase())
  }, [])
  const valid = password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) &&
    /\d/.test(password) && /[^A-Za-z0-9\s]/.test(password) && password === confirm
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!valid || busy || !token) return
    setBusy(true); setError('')
    try {
      const base = (process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'https://api.ufitgo.ng').replace(/\/$/, '')
      const response = await fetch(`${base}/api/onboarding/invitations/redeem`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, termsAccepted: true }),
        signal: AbortSignal.timeout(30000),
      })
      const body: unknown = await response.json()
      if (!response.ok) {
        const message = body && typeof body === 'object' && 'message' in body ? body.message : null
        throw new Error(typeof message === 'string' ? message : 'Could not set up your account. Please try again.')
      }
      if (!body || typeof body !== 'object' || !('accountCreated' in body) || body.accountCreated !== true)
        throw new Error('Could not confirm setup. Try logging in before trying again.')
      window.history.replaceState(null, '', window.location.pathname)
      setToken(''); setPassword(''); setConfirm(''); setDone(true)
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not confirm setup. Try logging in before trying again.')
    } finally { setBusy(false) }
  }
  if (done) return <p className="mt-5 font-semibold">Your account is ready. Open UfitGo and log in with your email and new password.</p>
  if (!token) return <p className="mt-5">Open the complete invitation link from your email. If it has expired, ask your agent for a new one.</p>
  return <form onSubmit={submit} className="mt-6 space-y-4">
    <p>Use at least 8 characters, including an uppercase letter, a lowercase letter, a number and a symbol. Do not share your password.</p>
    <label className="block font-semibold">Password<input type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 block w-full rounded-lg border p-3" required /></label>
    <label className="block font-semibold">Confirm password<input type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} className="mt-1 block w-full rounded-lg border p-3" required /></label>
    <p>By continuing, you agree to our <a className="underline" href="/terms" target="_blank" rel="noreferrer">Terms</a> and <a className="underline" href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</p>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <button type="submit" disabled={!valid || busy} className="block w-full rounded-xl bg-[#0b5334] px-5 py-4 text-center font-bold text-white disabled:opacity-50">{busy ? 'Creating account…' : 'Create account'}</button>
  </form>
}
