import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, BriefcaseBusiness, Building2, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { fetchCareerOpening, formatCareerDate, type CareerOpening } from '../data/careers'

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error'
const allowedDocumentTypes: Record<string, string> = {
    '.pdf': 'application/pdf',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}
const maxDocumentSize = 5 * 1024 * 1024

function isAllowedDocument(file: File) {
    const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
    return allowedDocumentTypes[extension] === file.type && file.size <= maxDocumentSize
}

export default function CareerDetail() {
    const { slug = '' } = useParams()
    const [result, setResult] = useState<{
        slug: string
        opening: CareerOpening | null
        error: string
    } | null>(null)
    const [submissionState, setSubmissionState] = useState<SubmissionState>('idle')
    const [submissionError, setSubmissionError] = useState('')
    const [documentError, setDocumentError] = useState('')
    const [resumeName, setResumeName] = useState('')
    const [supportingNames, setSupportingNames] = useState<string[]>([])

    useEffect(() => {
        const controller = new AbortController()
        fetchCareerOpening(slug, controller.signal)
            .then((opening) => setResult({ slug, opening, error: '' }))
            .catch((requestError: unknown) => {
                if (requestError instanceof Error && requestError.name === 'AbortError') return
                setResult({
                    slug,
                    opening: null,
                    error: requestError instanceof Error ? requestError.message : 'Unable to load this position.',
                })
            })
        return () => controller.abort()
    }, [slug])

    const isCurrentResult = result?.slug === slug
    const opening = isCurrentResult ? result.opening : null
    const loading = !isCurrentResult
    const loadError = isCurrentResult ? result.error : ''

    async function submitApplication(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!opening) return

        const form = event.currentTarget
        const formData = new FormData(form)
        formData.append('openingId', opening.id)
        setSubmissionState('submitting')
        setSubmissionError('')
        try {
            const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''
            const response = await fetch(`${apiBaseUrl}/api/public/applications`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                },
                body: formData,
            })
            const result = await response.json() as { message?: string }
            if (!response.ok) throw new Error(result.message || 'Unable to submit your application.')
            form.reset()
            setResumeName('')
            setSupportingNames([])
            setDocumentError('')
            setSubmissionState('success')
        } catch (requestError) {
            setSubmissionError(requestError instanceof Error ? requestError.message : 'Unable to submit your application.')
            setSubmissionState('error')
        }
    }

    return (
        <>
            <PageMeta
                title={opening ? `${opening.title} | Careers | Tribus TSG` : 'Career opportunity | Tribus TSG'}
                description={opening?.description.slice(0, 155) ?? 'Explore career opportunities at Tribus TSG.'}
                path={`/careers/${slug}`}
                noindex={!opening}
            />
            <main id="main-content" className="min-h-[65vh] bg-brand-light px-5 pb-20 pt-32 sm:pt-36">
                <div className="mx-auto max-w-6xl">
                    <Link to="/careers" className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition hover:text-amber-800"><ArrowLeft size={16} /> All careers</Link>
                    {loading ? (
                        <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">Loading position…</p>
                    ) : !opening ? (
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8">
                            <h1 className="font-heading text-2xl font-bold text-slate-950">Position unavailable</h1>
                            <p className="mt-3 text-sm leading-7 text-slate-600">{loadError || 'This position could not be found.'}</p>
                        </div>
                    ) : (
                        <>
                            <header className="mt-8 rounded-3xl bg-gradient-to-br from-brand-navy to-slate-800 p-6 text-white shadow-xl sm:p-10">
                                <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold"><BriefcaseBusiness size={14} /> Career opportunity</span>
                                <h1 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{opening.title}</h1>
                                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-200">
                                    <span className="inline-flex items-center gap-2"><Building2 size={16} />{opening.department}</span>
                                    <span className="inline-flex items-center gap-2"><MapPin size={16} />{opening.location}</span>
                                    <span>{opening.employmentType}</span>
                                </div>
                                <p className="mt-5 text-sm text-slate-300">Apply by {formatCareerDate(opening.applicationDeadline)}</p>
                            </header>

                            <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.72fr)]">
                                <div className="space-y-6">
                                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                        <h2 className="font-heading text-xl font-bold text-slate-950">About the role</h2>
                                        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">{opening.description}</p>
                                    </section>
                                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                        <h2 className="font-heading text-xl font-bold text-slate-950">What we are looking for</h2>
                                        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">{opening.requirements}</p>
                                    </section>
                                </div>

                                <section className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                    <h2 className="font-heading text-xl font-bold text-slate-950">Apply for this position</h2>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">Share your contact details and a short note about your interest in the role.</p>
                                    {submissionState === 'success' && <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" role="status">Thank you. Your application has been received.</p>}
                                    {submissionError && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">{submissionError}</p>}
                                    <form className="mt-5 space-y-4" onSubmit={(event) => void submitApplication(event)}>
                                        <label className="block text-sm font-semibold text-slate-700">
                                            Full name
                                            <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:bg-slate-100" name="name" autoComplete="name" maxLength={120} required disabled={submissionState === 'submitting'} />
                                        </label>
                                        <label className="block text-sm font-semibold text-slate-700">
                                            Email
                                            <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:bg-slate-100" name="email" type="email" autoComplete="email" maxLength={254} required disabled={submissionState === 'submitting'} />
                                        </label>
                                        <label className="block text-sm font-semibold text-slate-700">
                                            Phone <span className="font-normal text-slate-500">(optional)</span>
                                            <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:bg-slate-100" name="phone" type="tel" autoComplete="tel" maxLength={40} disabled={submissionState === 'submitting'} />
                                        </label>
                                        <label className="block text-sm font-semibold text-slate-700">
                                            Why are you interested?
                                            <textarea className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm leading-6 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:bg-slate-100" name="message" minLength={20} maxLength={5000} required disabled={submissionState === 'submitting'} />
                                        </label>
                                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                                            <div>
                                                <h3 className="text-sm font-bold text-slate-800">Application documents</h3>
                                                <p className="mt-1 text-xs leading-5 text-slate-500">PDF or DOCX only · 5 MB maximum per file</p>
                                            </div>
                                            <label className="mt-4 block text-sm font-semibold text-slate-700">
                                                Résumé or CV <span className="text-red-700">*</span>
                                                <input
                                                    className="mt-2 block w-full rounded-xl border border-slate-300 bg-white p-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-navy file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
                                                    type="file"
                                                    name="resume"
                                                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                                    required
                                                    disabled={submissionState === 'submitting'}
                                                    onChange={(event) => {
                                                        const file = event.target.files?.[0]
                                                        setDocumentError('')
                                                        if (file && !isAllowedDocument(file)) {
                                                            event.target.value = ''
                                                            setResumeName('')
                                                            setDocumentError('Choose a PDF or DOCX résumé no larger than 5 MB.')
                                                            return
                                                        }
                                                        setResumeName(file?.name ?? '')
                                                    }}
                                                />
                                                {resumeName && <span className="mt-2 block break-all text-xs font-medium text-slate-600">{resumeName}</span>}
                                            </label>
                                            <label className="mt-4 block text-sm font-semibold text-slate-700">
                                                Supporting documents <span className="font-normal text-slate-500">(optional, up to 4)</span>
                                                <input
                                                    className="mt-2 block w-full rounded-xl border border-slate-300 bg-white p-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700"
                                                    type="file"
                                                    name="supportingDocuments"
                                                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                                    multiple
                                                    disabled={submissionState === 'submitting'}
                                                    onChange={(event) => {
                                                        const files = Array.from(event.target.files ?? [])
                                                        setDocumentError('')
                                                        if (files.length > 4 || files.some((file) => !isAllowedDocument(file))) {
                                                            event.target.value = ''
                                                            setSupportingNames([])
                                                            setDocumentError('Choose up to four PDF or DOCX files, each no larger than 5 MB.')
                                                            return
                                                        }
                                                        setSupportingNames(files.map((file) => file.name))
                                                    }}
                                                />
                                                {supportingNames.length > 0 && (
                                                    <ul className="mt-2 space-y-1 text-xs font-medium text-slate-600">
                                                        {supportingNames.map((name) => <li className="break-all" key={name}>{name}</li>)}
                                                    </ul>
                                                )}
                                            </label>
                                            {documentError && <p className="mt-3 text-xs font-medium text-red-700" role="alert">{documentError}</p>}
                                        </div>
                                        <div className="sr-only" aria-hidden="true">
                                            <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
                                        </div>
                                        <p className="text-xs leading-5 text-slate-500">Your details and documents will be shared securely with the Tribus TSG recruitment team for this application.</p>
                                        <button className="w-full rounded-xl bg-brand-navy px-5 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={submissionState === 'submitting'}>
                                            {submissionState === 'submitting' ? 'Sending application…' : 'Submit application'}
                                        </button>
                                    </form>
                                </section>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </>
    )
}
