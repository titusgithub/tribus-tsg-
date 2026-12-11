import { useEffect, useState, type FormEvent } from 'react'
import { authenticatedFetch } from '../api'

type Role = {
  id: string
  name: string
  code: string
  description: string | null
  permissions: string[]
}

type ManagedUser = {
  id: string
  full_name: string
  email: string
  status: 'invited' | 'active' | 'suspended'
  must_change_password: boolean
  created_at: string
  roles: { id: string; name: string; code: string }[]
}

type ApiResult<T> = T & { message?: string }

const moduleLabels: Record<string, string> = {
  applications: 'Applications',
  audit_logs: 'Audit logs',
  careers: 'Careers',
  dashboard: 'Dashboard',
  enquiries: 'Enquiries',
  news: 'News',
  reports: 'Reports',
  roles: 'Roles',
  settings: 'System settings',
  users: 'Users',
}

function roleModules(role: Role) {
  return [...new Set(role.permissions.map((permission) => {
    const module = permission.split('.')[0]
    return moduleLabels[module] ?? module
  }))].join(', ')
}

export default function UsersManagement({
  token,
  onTokenChange,
  canManage,
}: {
  token: string
  onTokenChange: (token: string | null) => void
  canManage: boolean
}) {
  const [users, setUsers] = useState<ManagedUser[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([])
  const [temporaryPassword, setTemporaryPassword] = useState('')
  const [editingUserId, setEditingUserId] = useState<string | null>(null)
  const [editingRoleIds, setEditingRoleIds] = useState<string[]>([])

  useEffect(() => {
    const controller = new AbortController()
    const headers = { Authorization: `Bearer ${token}`, Accept: 'application/json' }

    async function loadUsers() {
      try {
        const [usersResponse, rolesResponse] = await Promise.all([
          authenticatedFetch('/api/users', token, onTokenChange, { headers, signal: controller.signal }),
          authenticatedFetch('/api/users/roles', token, onTokenChange, { headers, signal: controller.signal }),
        ])
        const [usersResult, rolesResult] = await Promise.all([
          usersResponse.json() as Promise<ApiResult<{ users: ManagedUser[] }>>,
          rolesResponse.json() as Promise<ApiResult<{ roles: Role[] }>>,
        ])
        if (!usersResponse.ok) throw new Error(usersResult.message || 'Unable to load users.')
        if (!rolesResponse.ok) throw new Error(rolesResult.message || 'Unable to load roles.')
        setUsers(usersResult.users)
        setRoles(rolesResult.roles)
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') return
        setError(requestError instanceof Error ? requestError.message : 'Unable to load users.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadUsers()
    return () => controller.abort()
  }, [token, refreshKey, onTokenChange])

  function toggleRole(roleId: string, selected: boolean, current: string[], update: (ids: string[]) => void) {
    update(selected ? [...current, roleId] : current.filter((id) => id !== roleId))
  }

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setTemporaryPassword('')
    try {
      const response = await authenticatedFetch('/api/users', token, onTokenChange, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ fullName, email, roleIds: selectedRoleIds }),
      })
      const result = await response.json() as ApiResult<{ user: ManagedUser; temporaryPassword: string }>
      if (!response.ok) throw new Error(result.message || 'Unable to add user.')
      setTemporaryPassword(result.temporaryPassword)
      setFullName('')
      setEmail('')
      setSelectedRoleIds([])
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to add user.')
    } finally {
      setSaving(false)
    }
  }

  async function saveRoles(user: ManagedUser) {
    setSaving(true)
    setError('')
    try {
      const response = await authenticatedFetch(`/api/users/${user.id}/roles`, token, onTokenChange, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ roleIds: editingRoleIds }),
      })
      const result = await response.json() as ApiResult<{ message: string }>
      if (!response.ok) throw new Error(result.message || 'Unable to update user access.')
      setEditingUserId(null)
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to update user access.')
    } finally {
      setSaving(false)
    }
  }

  async function changeStatus(user: ManagedUser, status: ManagedUser['status']) {
    setError('')
    try {
      const response = await authenticatedFetch(`/api/users/${user.id}/status`, token, onTokenChange, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ status }),
      })
      const result = await response.json() as ApiResult<{ message: string }>
      if (!response.ok) throw new Error(result.message || 'Unable to update account status.')
      setUsers((current) => current.map((item) => item.id === user.id ? { ...item, status } : item))
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to update account status.')
    }
  }

  async function copyTemporaryPassword() {
    if (!navigator.clipboard) {
      setError('Clipboard access is unavailable. Select and copy the temporary password manually.')
      return
    }

    try {
      await navigator.clipboard.writeText(temporaryPassword)
    } catch {
      setError('Could not access the clipboard. Select and copy the temporary password manually.')
    }
  }

  return (
    <div className="space-y-6">
      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm" role="alert">{error}</p>}

      {temporaryPassword && (
        <section className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 text-emerald-950 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-bold">User created — copy the temporary password now</h2>
              <p className="mt-1 text-sm">Share it securely. The user must change it when they first sign in.</p>
            </div>
            <button className="text-sm font-semibold underline" type="button" onClick={() => setTemporaryPassword('')}>Dismiss</button>
          </div>
          <code className="mt-4 block break-all rounded-xl border border-emerald-100 bg-white p-4 text-sm shadow-inner">{temporaryPassword}</code>
          <button className="mt-3 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800" type="button" onClick={() => void copyTemporaryPassword()}>Copy password</button>
        </section>
      )}

      {canManage && (
        <form className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(27,39,54,0.045)] sm:p-7" onSubmit={createUser}>
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-800">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></svg>
            </span>
            <div>
              <h2 className="text-base font-bold text-[#172538]">Add a user</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">Assign one or more roles to control which modules this person can access.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Full name
              <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength={150} required />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Email
              <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" type="email" autoComplete="off" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={255} required />
            </label>
          </div>
          <fieldset className="mt-5">
            <legend className="text-sm font-semibold text-slate-700">Access roles</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {roles.map((role) => (
                <label className={`flex cursor-pointer gap-3 rounded-xl border p-3.5 transition ${selectedRoleIds.includes(role.id) ? 'border-amber-300 bg-amber-50/70 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`} key={role.id}>
                  <input className="mt-0.5 accent-amber-700" type="checkbox" checked={selectedRoleIds.includes(role.id)} onChange={(event) => toggleRole(role.id, event.target.checked, selectedRoleIds, setSelectedRoleIds)} />
                  <span>
                    <strong className="block text-sm text-slate-800">{role.name}</strong>
                    <small className="mt-1 block text-xs text-slate-500">{role.description}</small>
                    <small className="mt-1 block text-xs text-amber-800">{roleModules(role)}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button className="mt-5 rounded-xl bg-[#172a42] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#172a42]/10 transition hover:-translate-y-0.5 hover:bg-[#243d5c] disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={saving || selectedRoleIds.length === 0}>
            {saving ? 'Adding user…' : 'Add user'}
          </button>
        </form>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(27,39,54,0.045)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
          <div>
            <h2 className="text-base font-bold text-[#172538]">Users and access</h2>
            <p className="mt-1 text-xs text-slate-500">Roles map to module permissions</p>
          </div>
          <button className="rounded-lg px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-50" type="button" onClick={() => {
            setLoading(true)
            setRefreshKey((current) => current + 1)
          }}>Refresh ↻</button>
        </div>
        {loading ? (
          <p className="p-7 text-sm text-slate-500">Loading users…</p>
        ) : users.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500">—</span>
            <p className="mt-4 text-sm font-semibold text-slate-800">No users found</p>
            <p className="mt-1 text-xs text-slate-500">Add a team member to get started.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {users.map((user) => (
              <article className="p-5 transition hover:bg-slate-50/60 sm:px-7" key={user.id}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-[220px] flex-1">
                    <strong className="block text-sm font-bold text-slate-900">{user.full_name}</strong>
                    <span className="mt-1 block text-sm text-slate-500">{user.email}</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {user.roles.map((role) => <span className="rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900" key={role.id}>{role.name}</span>)}
                      {user.roles.length === 0 && <span className="text-xs text-red-600">No access role assigned</span>}
                    </div>
                    {user.must_change_password && <p className="mt-2 text-xs font-medium text-amber-800">Must change temporary password at next sign-in</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 disabled:opacity-60" aria-label={`Status for ${user.full_name}`} value={user.status} disabled={!canManage} onChange={(event) => {
                      const status = event.target.value
                      if (status === 'invited' || status === 'active' || status === 'suspended') void changeStatus(user, status)
                    }}>
                      <option value="invited">Invited</option>
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                    </select>
                    {canManage && (
                      <button className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50/40" type="button" onClick={() => {
                        setEditingUserId(user.id)
                        setEditingRoleIds(user.roles.map((role) => role.id))
                      }}>Edit access</button>
                    )}
                  </div>
                </div>
                {editingUserId === user.id && (
                  <div className="mt-4 rounded-2xl border border-amber-100 bg-[#fffdf8] p-4 sm:p-5" role="dialog" aria-label={`Edit access for ${user.full_name}`}>
                    <fieldset>
                      <legend className="text-sm font-semibold text-slate-800">Assign roles</legend>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {roles.map((role) => (
                          <label className="flex items-center gap-2 text-sm text-slate-700" key={role.id}>
                            <input className="accent-amber-700" type="checkbox" checked={editingRoleIds.includes(role.id)} onChange={(event) => toggleRole(role.id, event.target.checked, editingRoleIds, setEditingRoleIds)} />
                            {role.name}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <div className="mt-4 flex gap-2">
                      <button className="rounded-xl bg-[#172a42] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60" type="button" disabled={saving || editingRoleIds.length === 0} onClick={() => void saveRoles(user)}>{saving ? 'Saving…' : 'Save access'}</button>
                      <button className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700" type="button" onClick={() => setEditingUserId(null)}>Cancel</button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
