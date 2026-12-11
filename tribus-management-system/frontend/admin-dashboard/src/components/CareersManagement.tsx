import { useEffect, useState, type FormEvent } from 'react'
import { authenticatedFetch } from '../api'

type OpeningStatus = 'draft' | 'published' | 'closed'
type ApplicationStatus = 'new' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired'

type CareerOpening = {
  id: string
  slug: string
  title: string
  department: string
  location: string
  employmentType: string
  description: string
  requirements: string
  applicationDeadline: string | null
  status: OpeningStatus
  publishedAt: string | null
  createdAt: string
}

type CareerApplication = {
  id: string
  openingId: string | null
  openingTitle: string
  applicantName: string
  email: string
  phone: string | null
  message: string
  status: ApplicationStatus
  createdAt: string
  documents: ApplicationDocument[]
}

type ApplicationDocument = {
  id: string
  documentType: 'resume' | 'supporting'
  originalName: string
  sizeBytes: number
}

type ApiResult<T> = T & { message?: string }
type CareerTab = 'openings' | 'applications'

function formatDate(value: string | null) {
  if (!value) return 'No deadline'
  const date = new Date(`${value.slice(0, 10)}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

const applicationStatusLabels: Record<ApplicationStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  shortlisted: 'Shortlisted',
  rejected: 'Rejected',
  hired: 'Hired',
}

export default function CareersManagement({
  token,
  onTokenChange,
  canViewCareers,
  canManageCareers,
  canViewApplications,
  canManageApplications,
  canDownloadDocuments,
  initialTab = 'openings',
}: {
  token: string
  onTokenChange: (token: string | null) => void
  canViewCareers: boolean
  canManageCareers: boolean
  canViewApplications: boolean
  canManageApplications: boolean
  canDownloadDocuments: boolean
  initialTab?: CareerTab
}) {
  const [tab, setTab] = useState<CareerTab>(initialTab)
  const [openings, setOpenings] = useState<CareerOpening[]>([])
  const [applications, setApplications] = useState<CareerApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [updatingApplicationId, setUpdatingApplicationId] = useState<string | null>(null)
  const [downloadingDocumentId, setDownloadingDocumentId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('')
  const [location, setLocation] = useState('')
  const [employmentType, setEmploymentType] = useState('Full-time')
  const [description, setDescription] = useState('')
  const [requirements, setRequirements] = useState('')
  const [applicationDeadline, setApplicationDeadline] = useState('')
  const [openingStatus, setOpeningStatus] = useState<OpeningStatus>('draft')

  useEffect(() => {
    const controller = new AbortController()
    const headers = { Authorization: `Bearer ${token}`, Accept: 'application/json' }

    async function loadData() {
      try {
        const [openingsResponse, applicationsResponse] = await Promise.all([
          canViewCareers
            ? authenticatedFetch('/api/careers', token, onTokenChange, { headers, signal: controller.signal })
            : Promise.resolve(null),
          canViewApplications
            ? authenticatedFetch('/api/applications', token, onTokenChange, { headers, signal: controller.signal })
            : Promise.resolve(null),
        ])

        if (openingsResponse) {
          const result = await openingsResponse.json() as ApiResult<{ openings: CareerOpening[] }>
          if (!openingsResponse.ok) throw new Error(result.message || 'Unable to load career openings.')
          setOpenings(result.openings)
        }
        if (applicationsResponse) {
          const result = await applicationsResponse.json() as ApiResult<{ applications: CareerApplication[] }>
          if (!applicationsResponse.ok) throw new Error(result.message || 'Unable to load applications.')
          setApplications(result.applications)
        }
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') return
        setError(requestError instanceof Error ? requestError.message : 'Unable to load careers data.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadData()
    return () => controller.abort()
  }, [token, refreshKey, canViewCareers, canViewApplications, onTokenChange])

  function resetForm() {
    setEditingId(null)
    setTitle('')
    setDepartment('')
    setLocation('')
    setEmploymentType('Full-time')
    setDescription('')
    setRequirements('')
    setApplicationDeadline('')
    setOpeningStatus('draft')
    setError('')
  }

  function editOpening(opening: CareerOpening) {
    setEditingId(opening.id)
    setTitle(opening.title)
    setDepartment(opening.department)
    setLocation(opening.location)
    setEmploymentType(opening.employmentType)
    setDescription(opening.description)
    setRequirements(opening.requirements)
    setApplicationDeadline(opening.applicationDeadline?.slice(0, 10) ?? '')
    setOpeningStatus(opening.status)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function saveOpening(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const response = await authenticatedFetch(
        `/api/careers${editingId ? `/${editingId}` : ''}`,
        token,
        onTokenChange,
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            title,
            department,
            location,
            employmentType,
            description,
            requirements,
            applicationDeadline: applicationDeadline || null,
            status: openingStatus,
          }),
        },
      )
      const result = await response.json() as ApiResult<{ opening: CareerOpening }>
      if (!response.ok) throw new Error(result.message || 'Unable to save the position.')
      resetForm()
      setLoading(true)
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to save the position.')
    } finally {
      setSaving(false)
    }
  }

  async function updateApplicationStatus(application: CareerApplication, status: ApplicationStatus) {
    setUpdatingApplicationId(application.id)
    setError('')
    try {
      const response = await authenticatedFetch(`/api/applications/${application.id}/status`, token, onTokenChange, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ status }),
      })
      const result = await response.json() as ApiResult<{ application: { id: string; status: ApplicationStatus } }>
      if (!response.ok) throw new Error(result.message || 'Unable to update application status.')
      setApplications((current) => current.map((item) =>
        item.id === application.id ? { ...item, status: result.application.status } : item
      ))
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to update application status.')
    } finally {
      setUpdatingApplicationId(null)
    }
  }

  async function downloadDocument(application: CareerApplication, file: ApplicationDocument) {
    setDownloadingDocumentId(file.id)
    setError('')
    try {
      const response = await authenticatedFetch(
        `/api/applications/${application.id}/documents/${file.id}`,
        token,
        onTokenChange,
        { headers: { Authorization: `Bearer ${token}` } },
      )
      if (!response.ok) {
        const result = await response.json() as { message?: string }
        throw new Error(result.message || 'Unable to download application document.')
      }

      const objectUrl = URL.createObjectURL(await response.blob())
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = file.originalName
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to download application document.')
    } finally {
      setDownloadingDocumentId(null)
    }
  }

  return (
    <div className="space-y-6">
      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm" role="alert">{error}</p>}

      {canViewCareers && canViewApplications && (
        <div className="flex w-fit gap-2 rounded-xl border border-slate-200 bg-slate-100 p-1.5" role="tablist" aria-label="Careers management">
          <button className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${tab === 'openings' ? 'bg-white text-[#172538] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`} type="button" role="tab" aria-selected={tab === 'openings'} onClick={() => setTab('openings')}>Job openings</button>
          <button className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${tab === 'applications' ? 'bg-white text-[#172538] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`} type="button" role="tab" aria-selected={tab === 'applications'} onClick={() => setTab('applications')}>Applications <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs">{applications.length}</span></button>
        </div>
      )}

      {tab === 'openings' && canViewCareers && (
        <>
          {canManageCareers && (
            <form className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(27,39,54,0.045)] sm:p-7" onSubmit={(event) => void saveOpening(event)}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-800">Careers</p>
                  <h2 className="mt-2 text-lg font-bold text-[#172538]">{editingId ? 'Edit position' : 'Create a position'}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Published positions appear on the public Careers page and accept applications until the deadline.</p>
                </div>
                {editingId && <button className="text-sm font-semibold text-slate-600 underline" type="button" onClick={resetForm}>Cancel editing</button>}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Position title
                  <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} minLength={3} required />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Department
                  <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={department} onChange={(event) => setDepartment(event.target.value)} maxLength={100} minLength={2} required />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Location
                  <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={location} onChange={(event) => setLocation(event.target.value)} maxLength={150} minLength={2} required />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Employment type
                  <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={employmentType} onChange={(event) => setEmploymentType(event.target.value)} maxLength={80} minLength={2} required />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Application deadline <span className="font-normal text-slate-500">(optional)</span>
                  <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" type="date" value={applicationDeadline} onChange={(event) => setApplicationDeadline(event.target.value)} />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Listing status
                  <select className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={openingStatus} onChange={(event) => {
                    if (event.target.value === 'draft' || event.target.value === 'published' || event.target.value === 'closed') setOpeningStatus(event.target.value)
                  }}>
                    <option value="draft">Draft — not public</option>
                    <option value="published">Published — accepting applications</option>
                    <option value="closed">Closed — not public</option>
                  </select>
                </label>
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Position description
                  <textarea className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm leading-6 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={20000} minLength={20} required />
                </label>
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Requirements
                  <textarea className="mt-2 min-h-28 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm leading-6 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={requirements} onChange={(event) => setRequirements(event.target.value)} maxLength={12000} minLength={10} required />
                </label>
              </div>
              <button className="mt-5 rounded-xl bg-[#172a42] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#243d5c] disabled:opacity-50" type="submit" disabled={saving}>
                {saving ? 'Saving…' : editingId ? 'Save position' : 'Create position'}
              </button>
            </form>
          )}

          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(27,39,54,0.045)]">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
              <div><h2 className="text-base font-bold text-[#172538]">Job openings</h2><p className="mt-1 text-xs text-slate-500">{openings.length} {openings.length === 1 ? 'position' : 'positions'}</p></div>
              <button className="rounded-lg px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-50" type="button" onClick={() => {
                setLoading(true)
                setRefreshKey((current) => current + 1)
              }}>Refresh ↻</button>
            </div>
            {loading ? <p className="p-7 text-sm text-slate-500">Loading positions…</p> : openings.length === 0 ? (
              <p className="p-7 text-sm text-slate-500">No positions yet. Create a draft above to get started.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {openings.map((opening) => (
                  <article className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-7" key={opening.id}>
                    <div className="min-w-[220px] flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">{opening.title}</h3>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${opening.status === 'published' ? 'bg-emerald-50 text-emerald-800' : opening.status === 'closed' ? 'bg-slate-200 text-slate-600' : 'bg-amber-50 text-amber-800'}`}>{opening.status}</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{opening.department} · {opening.location} · {opening.employmentType}</p>
                      <p className="mt-2 text-xs text-slate-400">Deadline: {formatDate(opening.applicationDeadline)} · /careers/{opening.slug}</p>
                    </div>
                    {canManageCareers && <button className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50/40" type="button" onClick={() => editOpening(opening)}>Edit</button>}
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {tab === 'applications' && canViewApplications && (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(27,39,54,0.045)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
            <div><h2 className="text-base font-bold text-[#172538]">Applications</h2><p className="mt-1 text-xs text-slate-500">Latest 250 submissions, newest first</p></div>
            <button className="rounded-lg px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-50" type="button" onClick={() => {
              setLoading(true)
              setRefreshKey((current) => current + 1)
            }}>Refresh ↻</button>
          </div>
          {loading ? <p className="p-7 text-sm text-slate-500">Loading applications…</p> : applications.length === 0 ? (
            <p className="p-7 text-sm text-slate-500">No applications received yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {applications.map((application) => (
                <article className="p-5 sm:px-7" key={application.id}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-[220px] flex-1">
                      <h3 className="font-bold text-slate-900">{application.applicantName}</h3>
                      <p className="mt-1 text-sm text-slate-600">{application.openingTitle}</p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                        <a className="font-semibold text-amber-800 hover:underline" href={`mailto:${application.email}`}>{application.email}</a>
                        {application.phone && <a className="hover:underline" href={`tel:${application.phone}`}>{application.phone}</a>}
                        <span>{formatDate(application.createdAt)}</span>
                      </div>
                    </div>
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 disabled:opacity-60" aria-label={`Application status for ${application.applicantName}`} value={application.status} disabled={!canManageApplications || updatingApplicationId === application.id} onChange={(event) => {
                      const status = event.target.value
                      if (status === 'new' || status === 'reviewing' || status === 'shortlisted' || status === 'rejected' || status === 'hired') void updateApplicationStatus(application, status)
                    }}>
                      {Object.entries(applicationStatusLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                    </select>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">{application.message}</p>
                  {application.documents.length > 0 && (
                    <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700">Application documents</h4>
                        <span className="text-xs text-slate-500">{application.documents.length} {application.documents.length === 1 ? 'file' : 'files'}</span>
                      </div>
                      <ul className="mt-3 divide-y divide-slate-100">
                        {application.documents.map((file) => (
                          <li className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" key={file.id}>
                            <div className="min-w-0 flex-1">
                              <p className="break-all text-sm font-semibold text-slate-800">{file.originalName}</p>
                              <p className="mt-1 text-xs text-slate-500">
                                {file.documentType === 'resume' ? 'Résumé / CV' : 'Supporting document'}
                                {' · '}
                                {file.sizeBytes < 1024 * 1024
                                  ? `${Math.max(1, Math.round(file.sizeBytes / 1024))} KB`
                                  : `${(file.sizeBytes / (1024 * 1024)).toFixed(1)} MB`}
                              </p>
                            </div>
                            {canDownloadDocuments ? (
                              <button
                                className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 disabled:opacity-50"
                                type="button"
                                disabled={downloadingDocumentId === file.id}
                                onClick={() => void downloadDocument(application, file)}
                              >
                                {downloadingDocumentId === file.id ? 'Downloading…' : 'Download'}
                              </button>
                            ) : <span className="text-xs text-slate-500">Download access required</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
