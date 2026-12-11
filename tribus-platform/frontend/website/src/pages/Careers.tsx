import { useEffect, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Building2, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { fetchCareerOpenings, type CareerOpeningSummary } from '../data/careers'

export default function Careers() {
    const [openings, setOpenings] = useState<CareerOpeningSummary[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()
        fetchCareerOpenings(controller.signal)
            .then(setOpenings)
            .catch((requestError: unknown) => {
                if (requestError instanceof Error && requestError.name === 'AbortError') return
                setError(requestError instanceof Error ? requestError.message : 'Unable to load current opportunities.')
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })
        return () => controller.abort()
    }, [])

    return (
        <>
            <PageMeta
                title="Careers | Tribus TSG"
                description="Explore current career opportunities and join the Tribus TSG team."
                path="/careers"
            />
            <main id="main-content">
                <header className="border-b border-slate-200 bg-white px-5 pb-10 pt-32 sm:px-8 sm:pb-12 sm:pt-36">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div className="max-w-3xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">Careers at Tribus TSG</p>
                            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                                Build meaningful work with us.
                            </h1>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                                Join a team bringing together security, technology, training and manufacturing to create practical value for organisations and communities.
                            </p>
                        </div>
                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-900">
                            <BriefcaseBusiness size={15} />
                            Opportunities at Tribus
                        </span>
                    </div>
                </header>
                <section className="bg-brand-light px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-9 max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">Current opportunities</p>
                            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Open positions</h2>
                            <p className="mt-4 text-sm leading-7 text-slate-600">Find a role that matches your experience and make an impact with Tribus TSG.</p>
                        </div>
                        {loading ? (
                            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">Loading open positions…</p>
                        ) : error ? (
                            <p className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700" role="alert">{error}</p>
                        ) : openings.length === 0 ? (
                            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
                                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-amber-800"><BriefcaseBusiness size={25} /></span>
                                <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">No open positions right now</h3>
                                <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-600">There are no current vacancies. Please check back for future opportunities.</p>
                            </div>
                        ) : (
                            <div className="grid gap-5 lg:grid-cols-2">
                                {openings.map((opening) => (
                                    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:p-8" key={opening.id}>
                                        <div className="flex items-start justify-between gap-4">
                                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-800"><BriefcaseBusiness size={22} /></span>
                                            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-800">Accepting applications</span>
                                        </div>
                                        <h3 className="mt-5 font-heading text-xl font-bold leading-snug text-slate-950 sm:text-2xl">{opening.title}</h3>
                                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                                            <span className="inline-flex items-center gap-2"><Building2 size={15} className="text-amber-700" />{opening.department}</span>
                                            <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-amber-700" />{opening.location}</span>
                                        </div>
                                        <p className="mt-3 text-sm text-slate-500">{opening.employmentType}</p>
                                        <Link className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800" to={`/careers/${opening.slug}`}>
                                            View position and apply <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    )
}
