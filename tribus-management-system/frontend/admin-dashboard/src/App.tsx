import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { authenticatedFetch } from './api'
import CareersManagement from './components/CareersManagement'
import ChangePassword from './components/ChangePassword'
import NewsManagement from './components/NewsManagement'
import UsersManagement from './components/UsersManagement'

type IconName = 'grid' | 'mail' | 'news' | 'briefcase' | 'users' | 'reports' | 'settings' | 'chevron' | 'search' | 'bell' | 'logout'

const icons: Record<IconName, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  news: <><path d="M4 22h16a2 2 0 0 0 2-2V4H6a2 2 0 0 0-2 2v14a2 2 0 0 1-2 2Z" /><path d="M8 9h8M8 13h8M8 17h5" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  reports: <><path d="M3 3v18h18" /><path d="m7 16 4-5 4 3 5-7" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.42 1.42-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V19.5h-2v-.08a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06-1.42-1.42.06-.06A1.65 1.65 0 0 0 9.6 15a1.65 1.65 0 0 0-1.51-1H8v-2h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06L10.63 7.7l.06.06A1.65 1.65 0 0 0 12.5 8a1.65 1.65 0 0 0 1-1.51V6.4h2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06 1.42 1.42-.06.06A1.65 1.65 0 0 0 19.4 11a1.65 1.65 0 0 0 1.51 1H21v2h-.09A1.65 1.65 0 0 0 19.4 15Z" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  logout: <><path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
}

function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''
const navigation: { name: string; icon: IconName; permission?: string }[] = [
  { name: 'Overview', icon: 'grid' },
  { name: 'Enquiries', icon: 'mail', permission: 'enquiries.view' },
  { name: 'News & Media', icon: 'news', permission: 'news.view' },
  { name: 'Careers', icon: 'briefcase', permission: 'careers.view' },
  { name: 'Applications', icon: 'mail', permission: 'applications.view' },
  { name: 'Users & Roles', icon: 'users', permission: 'users.view' },
  { name: 'Reports', icon: 'reports', permission: 'reports.view' },
  { name: 'System Settings', icon: 'settings', permission: 'settings.manage' },
]

type Enquiry = {
  id: string
  name: string
  email: string
  phone: string | null
  service: string
  message: string
  status: 'new' | 'in_review' | 'resolved'
  created_at: string
}

type LoginResult = {
  accessToken: string
  user: { fullName: string; email: string; permissions: string[]; mustChangePassword: boolean }
  message?: string
}

function formatStatus(status: Enquiry['status']) {
  return status === 'in_review' ? 'In review' : status[0].toUpperCase() + status.slice(1)
}

function isEnquiryStatus(value: string): value is Enquiry['status'] {
  return value === 'new' || value === 'in_review' || value === 'resolved'
}

function formatEnquiryDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function EnquiryList({
  enquiries,
  loading,
  title,
  subtitle,
  updatingId,
  onRefresh,
  onStatusChange,
  onViewAll,
}: {
  enquiries: Enquiry[]
  loading: boolean
  title: string
  subtitle: string
  updatingId: string | null
  onRefresh: () => void
  onStatusChange: (enquiry: Enquiry, status: Enquiry['status']) => void
  onViewAll?: () => void
}) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_36px_rgba(27,39,54,0.055)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
        <div>
          <h2 className="text-base font-bold tracking-tight text-[#172538]">{title}</h2>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          {onViewAll && (
            <button className="rounded-xl px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-50" type="button" onClick={onViewAll}>
              View all
              <span className="ml-1.5" aria-hidden="true">→</span>
            </button>
          )}
          <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-amber-300 hover:bg-amber-50/50 hover:text-amber-900" type="button" onClick={onRefresh}>
            Refresh
          </button>
        </div>
      </div>
      {loading ? (
        <div className="flex items-center gap-3 px-6 py-10 text-sm text-slate-500">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-amber-600" />
          Loading enquiries…
        </div>
      ) : enquiries.length === 0 ? (
        <div className="px-6 py-12 text-center sm:py-16">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-500">
            <Icon name="mail" size={22} />
          </span>
          <p className="mt-4 text-sm font-bold text-slate-800">Your inbox is clear</p>
          <p className="mt-1 text-xs text-slate-500">New website enquiries will appear here as soon as they arrive.</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {enquiries.map((enquiry) => {
            const initials = enquiry.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()
            return (
              <article className="grid gap-4 px-5 py-4 transition hover:bg-slate-50/70 sm:px-7 lg:grid-cols-[minmax(150px,1.05fr)_minmax(130px,0.9fr)_minmax(170px,1.4fr)_minmax(110px,auto)_auto] lg:items-center" key={enquiry.id}>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf2f7] text-[11px] font-extrabold text-[#344b66]">{initials}</span>
                  <span className="min-w-0">
                    <strong className="block truncate text-xs font-bold text-slate-900">{enquiry.name}</strong>
                    <a className="mt-1 block truncate text-[11px] text-slate-500 hover:text-amber-800 hover:underline" href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
                  </span>
                </div>
                <span className="inline-flex w-fit rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">{enquiry.service}</span>
                <p className="line-clamp-2 text-xs leading-5 text-slate-500">{enquiry.message}</p>
                <time className="text-[11px] text-slate-500" dateTime={enquiry.created_at}>{formatEnquiryDate(enquiry.created_at)}</time>
                <select
                  className="w-fit rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 disabled:opacity-50"
                  aria-label={`Status for ${enquiry.name}`}
                  value={enquiry.status}
                  disabled={updatingId === enquiry.id}
                  onChange={(event) => {
                    if (isEnquiryStatus(event.target.value)) onStatusChange(enquiry, event.target.value)
                  }}
                >
                  <option value="new">{formatStatus('new')}</option>
                  <option value="in_review">{formatStatus('in_review')}</option>
                  <option value="resolved">{formatStatus('resolved')}</option>
                </select>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

function OverviewContent({
  enquiries,
  totalEnquiries,
  loading,
  updatingId,
  onRefresh,
  onStatusChange,
  onViewAll,
}: {
  enquiries: Enquiry[]
  totalEnquiries: number
  loading: boolean
  updatingId: string | null
  onRefresh: () => void
  onStatusChange: (enquiry: Enquiry, status: Enquiry['status']) => void
  onViewAll: () => void
}) {
  const counts = enquiries.reduce(
    (result, enquiry) => ({ ...result, [enquiry.status]: result[enquiry.status] + 1 }),
    { new: 0, in_review: 0, resolved: 0 }
  )
  const serviceCounts = [...enquiries.reduce((result, enquiry) => {
    result.set(enquiry.service, (result.get(enquiry.service) ?? 0) + 1)
    return result
  }, new Map<string, number>()).entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 4)
  const serviceMax = serviceCounts[0]?.[1] ?? 1
  const countedEnquiries = enquiries.length
  const statusSummary = [
    { label: 'New', count: counts.new, color: 'bg-amber-500' },
    { label: 'In review', count: counts.in_review, color: 'bg-blue-500' },
    { label: 'Resolved', count: counts.resolved, color: 'bg-emerald-500' },
  ]

  const metrics = [
    { label: 'Total received', value: totalEnquiries, note: 'All-time enquiries', icon: 'mail' as const, tone: 'amber' },
    { label: 'New', value: counts.new, note: `Of latest ${countedEnquiries}`, icon: 'bell' as const, tone: 'orange' },
    { label: 'In review', value: counts.in_review, note: `Of latest ${countedEnquiries}`, icon: 'grid' as const, tone: 'blue' },
    { label: 'Resolved', value: counts.resolved, note: `Of latest ${countedEnquiries}`, icon: 'reports' as const, tone: 'green' },
  ]

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Enquiry summary">
        {metrics.map((metric) => (
          <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_rgba(27,39,54,0.04)] sm:p-5" key={metric.label}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">{metric.label}</p>
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${metric.tone === 'amber' ? 'bg-amber-50 text-amber-800' : metric.tone === 'orange' ? 'bg-orange-50 text-orange-800' : metric.tone === 'blue' ? 'bg-blue-50 text-blue-800' : 'bg-emerald-50 text-emerald-800'}`}>
                <Icon name={metric.icon} size={18} />
              </span>
            </div>
            <strong className="mt-3 block text-3xl font-semibold tracking-tight text-[#172538]">{loading ? '…' : metric.value.toLocaleString()}</strong>
            <p className="mt-1.5 text-[11px] text-slate-500">{metric.note}</p>
          </article>
        ))}
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <EnquiryList
          enquiries={enquiries.slice(0, 5)}
          loading={loading}
          title="Recent enquiries"
          subtitle="The latest requests submitted through the website"
          updatingId={updatingId}
          onRefresh={onRefresh}
          onStatusChange={onStatusChange}
          onViewAll={onViewAll}
        />
        <aside className="space-y-5">
          <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_36px_rgba(27,39,54,0.055)] sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[#172538]">Enquiry pipeline</h2>
                <p className="mt-1 text-xs text-slate-500">Latest {countedEnquiries} records</p>
              </div>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[10px] font-bold text-slate-600">{countedEnquiries}</span>
            </div>
            <div className="mt-5 space-y-4">
              {statusSummary.map((status) => (
                <div key={status.label}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-slate-600"><span className={`h-2 w-2 rounded-full ${status.color}`} />{status.label}</span>
                    <strong className="text-slate-800">{loading ? '…' : status.count}</strong>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <span className={`block h-full rounded-full ${status.color} transition-all`} style={{ width: `${countedEnquiries ? status.count / countedEnquiries * 100 : 0}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_36px_rgba(27,39,54,0.055)] sm:p-6">
            <div>
              <h2 className="text-sm font-bold text-[#172538]">Popular services</h2>
              <p className="mt-1 text-xs text-slate-500">Most mentioned in recent enquiries</p>
            </div>
            {serviceCounts.length > 0 ? (
              <div className="mt-5 space-y-4">
                {serviceCounts.map(([service, count], index) => (
                  <div key={service}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                      <span className="min-w-0 truncate font-semibold text-slate-600">{service}</span>
                      <span className="shrink-0 font-bold text-slate-800">{count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <span className={`block h-full rounded-full ${index === 0 ? 'bg-amber-500' : 'bg-slate-300'}`} style={{ width: `${count / serviceMax * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-slate-50 px-3 py-4 text-xs leading-5 text-slate-500">Service insights will appear after the first website enquiries arrive.</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  )
}

function SignIn({
  onSignedIn,
  sessionExpired,
}: {
  onSignedIn: (token: string, user: LoginResult['user']) => void
  sessionExpired: boolean
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const result = await response.json() as LoginResult
      if (!response.ok) {
        throw new Error(result.message || 'Unable to sign in.')
      }
      onSignedIn(result.accessToken, result.user)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to sign in.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f4f6f8] px-5 py-10 text-[#172538]">
      <div className="w-full max-w-[390px]">
        <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(27,39,54,0.08)] sm:p-8" onSubmit={handleSubmit}>
          <div className="mb-7 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl border border-slate-100 bg-white p-1">
              <img className="h-full w-full object-contain" src="/tribus-logo.png" alt="" />
            </span>
            <span>
              <strong className="block text-sm tracking-wide text-[#172538]">TRIBUS TSG</strong>
              <span className="mt-1 block text-xs text-slate-500">Management portal</span>
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#172538]">Sign in</h1>
          <p className="mt-1.5 text-sm text-slate-500">Enter your work account details to continue.</p>
          {sessionExpired && <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="status">Your session expired. Sign in again to continue.</p>}
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">
              Email address
              <input className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15" type="email" autoComplete="username" placeholder="name@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Password
              <input className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>
          </div>
          {error && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
          <button className="mt-6 h-11 w-full rounded-lg bg-[#172a42] px-4 text-sm font-bold text-white transition hover:bg-[#243d5c] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-slate-500">Need access? Contact your system administrator.</p>
      </div>
    </main>
  )
}

export default function App() {
  const [token, setToken] = useState<string | null>(null)
  const [fullName, setFullName] = useState('')
  const [permissions, setPermissions] = useState<string[]>([])
  const [mustChangePassword, setMustChangePassword] = useState(false)
  const [sessionExpired, setSessionExpired] = useState(false)
  const [currentDateLabel] = useState(() => new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date()))
  const [activePage, setActivePage] = useState('Overview')
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [totalEnquiries, setTotalEnquiries] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleTokenChange = useCallback((nextToken: string | null) => {
    if (nextToken) {
      setToken(nextToken)
      return
    }

    setSessionExpired(true)
    setToken(null)
    setFullName('')
    setPermissions([])
    setMustChangePassword(false)
    setEnquiries([])
    setTotalEnquiries(0)
  }, [])

  useEffect(() => {
    if (!token || mustChangePassword || !permissions.includes('enquiries.view')) return

    const controller = new AbortController()
    authenticatedFetch('/api/enquiries', token, handleTokenChange, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json() as { enquiries?: Enquiry[]; total?: number; message?: string }
        if (!response.ok) throw new Error(result.message || 'Unable to load enquiries.')
        setEnquiries(result.enquiries ?? [])
        setTotalEnquiries(result.total ?? 0)
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof Error && requestError.name === 'AbortError') return
        setError(requestError instanceof Error ? requestError.message : 'Unable to load enquiries.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [token, refreshKey, permissions, mustChangePassword, handleTokenChange])

  async function updateStatus(enquiry: Enquiry, status: Enquiry['status']) {
    if (!token) return
    setUpdatingId(enquiry.id)
    setError('')
    try {
      const response = await authenticatedFetch(`/api/enquiries/${enquiry.id}/status`, token, handleTokenChange, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ status }),
      })
      const result = await response.json() as { message?: string }
      if (!response.ok) throw new Error(result.message || 'Unable to update enquiry.')
      setEnquiries((current) => current.map((item) => item.id === enquiry.id ? { ...item, status } : item))
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to update enquiry.')
    } finally {
      setUpdatingId(null)
    }
  }

  function signOut() {
    void fetch(`${apiBaseUrl}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    }).then((response) => {
      if (!response.ok) console.error('Unable to revoke the dashboard session.')
    }).catch((requestError: unknown) => {
      console.error('Unable to revoke the dashboard session:', requestError)
    })
    setToken(null)
    setFullName('')
    setPermissions([])
    setMustChangePassword(false)
    setEnquiries([])
    setTotalEnquiries(0)
    setError('')
    setSessionExpired(false)
  }

  if (!token) {
    return <SignIn sessionExpired={sessionExpired} onSignedIn={(accessToken, name) => {
      setToken(accessToken)
      setFullName(name.fullName)
      setPermissions(name.permissions)
      setMustChangePassword(name.mustChangePassword)
      setLoading(true)
      setError('')
      setSessionExpired(false)
    }} />
  }

  if (mustChangePassword) {
    return <ChangePassword token={token} onTokenChange={handleTokenChange} onChanged={() => setMustChangePassword(false)} />
  }

  const visibleNavigation = navigation.filter((item) => !item.permission || permissions.includes(item.permission))
  const firstName = fullName.trim().split(/\s+/)[0] || 'there'
  const openEnquiries = enquiries.filter((enquiry) => enquiry.status !== 'resolved').length

  function refreshEnquiries() {
    setLoading(true)
    setRefreshKey((current) => current + 1)
  }

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-[#172538] antialiased">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[270px] flex-col border-r border-white/5 bg-[#111f33] px-5 py-6 text-slate-300 md:flex">
        <a className="mb-10 flex items-center gap-3 px-1" href="#" onClick={(event) => event.preventDefault()}>
          <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl bg-white p-1.5 shadow-lg shadow-black/10">
            <img className="h-full w-full object-contain" src="/tribus-logo.png" alt="" />
          </span>
          <span>
            <strong className="block text-sm tracking-wide text-white">TRIBUS TSG</strong>
            <span className="mt-1 block text-[10px] font-medium tracking-wide text-slate-400">Management workspace</span>
          </span>
        </a>
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Workspace</p>
        <nav className="flex flex-col gap-1" aria-label="Main navigation">
          {visibleNavigation.map((item) => (
            <button key={item.name} className={`group relative flex h-12 items-center gap-3 rounded-xl px-3 text-left text-[13px] font-semibold transition-all ${activePage === item.name ? 'bg-white/10 text-white shadow-inner shadow-white/5' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`} onClick={() => setActivePage(item.name)} type="button">
              {activePage === item.name && <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-amber-300" />}
              <Icon name={item.icon} size={18} className={activePage === item.name ? 'text-amber-300' : 'text-slate-500 group-hover:text-slate-300'} />
              <span className="flex-1">{item.name}</span>
              {activePage === item.name && <Icon name="chevron" size={15} className="text-slate-500" />}
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-300 text-xs font-extrabold text-[#172538]">
              {fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block truncate text-xs text-white">{fullName}</strong>
              <span className="mt-1 block truncate text-[10px] text-slate-400">Administrator</span>
            </span>
          </div>
          <button className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white" type="button" onClick={signOut}>
            <Icon name="logout" size={15} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-h-screen md:pl-[270px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 md:block">Workspace <span className="mx-2 text-slate-300">/</span> <span className="text-slate-600">{activePage}</span></div>
            <select className="max-w-40 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 md:hidden" aria-label="Select management page" value={activePage} onChange={(event) => setActivePage(event.target.value)}>
              {visibleNavigation.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-emerald-800 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />               Signed in
            </span>
            <span className="hidden h-8 w-px bg-slate-200 sm:block" />
            <span className="hidden text-right sm:block">
              <strong className="block text-xs font-bold text-slate-800">{fullName}</strong>
              <span className="mt-1 block text-[10px] text-slate-500">Management team</span>
            </span>
            <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-amber-300 hover:text-[#14243a] md:hidden" type="button" aria-label="Sign out" onClick={signOut}>
              <Icon name="logout" size={17} />
            </button>
          </div>
        </header>
        <div className="mx-auto max-w-[1450px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          {activePage === 'Overview' && permissions.includes('enquiries.view') ? (
            <section className="relative isolate mb-6 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#112139] via-[#172b45] to-[#243d5c] px-6 py-7 text-white shadow-[0_18px_40px_rgba(20,37,59,0.18)] sm:px-8 sm:py-8 lg:px-10">
              <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-2 -top-16 -z-10 h-64 w-64 rounded-full border border-white/[0.07]" />
              <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="max-w-2xl">
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                    Tribus TSG · Overview
                  </p>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Welcome back, {firstName}.</h1>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                    A clear view of incoming requests and what needs your team’s attention.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button className="rounded-xl bg-amber-300 px-4 py-2.5 text-xs font-extrabold text-[#172538] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-amber-200" type="button" onClick={() => setActivePage('Enquiries')}>
                      Open enquiry inbox <span className="ml-1.5" aria-hidden="true">→</span>
                    </button>
                    <span className="text-xs text-slate-300">{currentDateLabel}</span>
                  </div>
                </div>
                <div className="min-w-[205px] rounded-2xl border border-white/10 bg-white/[0.08] p-4 backdrop-blur-sm sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300">Inbox pulse · latest 100</p>
                  <strong className="mt-3 block text-3xl font-semibold tracking-tight text-white">
                    {loading ? '…' : openEnquiries}
                    <span className="ml-2 text-sm font-medium text-slate-300">open</span>
                  </strong>
                  <p className="mt-2 text-xs text-slate-300">
                    {openEnquiries === 0 ? 'No open requests in recent records' : 'Requests awaiting follow-up'}
                  </p>
                </div>
              </div>
            </section>
          ) : (
            <div className="mb-7">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-800">Management</p>
              <h1 className="text-3xl font-semibold tracking-tight text-[#172538] sm:text-[2.15rem]">{activePage}</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Manage {activePage.toLowerCase()} and keep your workspace up to date.</p>
            </div>
          )}

          {error && <p className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm" role="alert">{error}</p>}

          {activePage === 'Careers' && permissions.includes('careers.view') ? (
            <CareersManagement
              key="careers"
              token={token}
              onTokenChange={handleTokenChange}
              canViewCareers={permissions.includes('careers.view')}
              canManageCareers={permissions.includes('careers.manage')}
              canViewApplications={permissions.includes('applications.view')}
              canManageApplications={permissions.includes('applications.manage')}
              canDownloadDocuments={permissions.includes('applications.documents.download')}
              initialTab="openings"
            />
          ) : activePage === 'Applications' && permissions.includes('applications.view') ? (
            <CareersManagement
              key="applications"
              token={token}
              onTokenChange={handleTokenChange}
              canViewCareers={permissions.includes('careers.view')}
              canManageCareers={permissions.includes('careers.manage')}
              canViewApplications={permissions.includes('applications.view')}
              canManageApplications={permissions.includes('applications.manage')}
              canDownloadDocuments={permissions.includes('applications.documents.download')}
              initialTab="applications"
            />
          ) : activePage === 'News & Media' && permissions.includes('news.view') ? (
            <NewsManagement
              token={token}
              onTokenChange={handleTokenChange}
              canManage={permissions.includes('news.manage')}
              canPublish={permissions.includes('news.publish')}
            />
          ) : activePage === 'Users & Roles' && permissions.includes('users.view') ? (
            <UsersManagement token={token} onTokenChange={handleTokenChange} canManage={permissions.includes('users.manage')} />
          ) : activePage === 'Overview' && permissions.includes('enquiries.view') ? (
            <OverviewContent
              enquiries={enquiries}
              totalEnquiries={totalEnquiries}
              loading={loading}
              updatingId={updatingId}
              onRefresh={refreshEnquiries}
              onStatusChange={(enquiry, status) => void updateStatus(enquiry, status)}
              onViewAll={() => setActivePage('Enquiries')}
            />
          ) : activePage === 'Enquiries' && permissions.includes('enquiries.view') ? (
            <EnquiryList
              enquiries={enquiries}
              loading={loading}
              title="Website enquiries"
              subtitle="Latest 100 records, newest first"
              updatingId={updatingId}
              onRefresh={refreshEnquiries}
              onStatusChange={(enquiry, status) => void updateStatus(enquiry, status)}
            />
          ) : (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-8 text-sm text-slate-500 shadow-sm">
              This module is not connected to the website yet.
            </section>
          )}
        </div>
      </main>
    </div>
  )
}
