import { useState, type FormEvent } from 'react'
import { authenticatedFetch } from '../api'

export default function ChangePassword({
  token,
  onTokenChange,
  onChanged,
}: {
  token: string
  onTokenChange: (token: string | null) => void
  onChanged: () => void
}) {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (newPassword !== confirmPassword) {
      setError('The new passwords do not match.')
      return
    }

    setSaving(true)
    try {
      const response = await authenticatedFetch('/api/auth/change-password', token, onTokenChange, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const result = await response.json() as { message?: string }
      if (!response.ok) throw new Error(result.message || 'Unable to change password.')
      onChanged()
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to change password.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f5f1] px-5 py-10 text-[#172538]">
      <form className="w-full max-w-[460px] rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_24px_70px_rgba(27,39,54,0.10)] sm:p-10" onSubmit={submit}>
        <div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-800">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-800">First sign-in</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#172538]">Set a new password</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Choose a private password to finish setting up your account.</p>
        <label className="mt-6 block text-sm font-semibold text-slate-700">
          Temporary password
          <input className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required />
        </label>
        <label className="mt-4 block text-sm font-semibold text-slate-700">
          New password
          <input className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" type="password" autoComplete="new-password" minLength={12} maxLength={200} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required />
        </label>
        <label className="mt-4 block text-sm font-semibold text-slate-700">
          Confirm new password
          <input className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" type="password" autoComplete="new-password" minLength={12} maxLength={200} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
        </label>
        {error && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
        <button className="mt-6 h-12 w-full rounded-xl bg-[#172a42] font-bold text-white shadow-lg shadow-[#172a42]/15 transition hover:-translate-y-0.5 hover:bg-[#243d5c] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={saving}>
          {saving ? 'Updating password…' : 'Update password'}
        </button>
      </form>
    </main>
  )
}
