
import { useEffect, useState } from 'react'
import {
    ArrowRight,
    ArrowUpRight,
    BriefcaseBusiness,
    MapPin,
    MoveUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageMeta from '../components/PageMeta'
import {
    fetchCareerOpenings,
    type CareerOpeningSummary,
} from '../data/careers'

const benefits = [
    {
        number: '01',
        title: 'Meaningful work',
        description: 'Contribute to solutions that create practical value.',
    },
    {
        number: '02',
        title: 'Shared ambition',
        description: 'Work with people who value ideas and collaboration.',
    },
    {
        number: '03',
        title: 'Room to grow',
        description: 'Develop your skills and expand your experience.',
    },
]

const careersImage = `${import.meta.env.BASE_URL}images/terence.jpg`

export default function Careers() {
    const [openings, setOpenings] = useState<CareerOpeningSummary[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        fetchCareerOpenings(controller.signal)
            .then(setOpenings)
            .catch((requestError: unknown) => {
                if (
                    requestError instanceof Error &&
                    requestError.name === 'AbortError'
                ) {
                    return
                }

                setError(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to load current opportunities.',
                )
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            })

        return () => controller.abort()
    }, [])

    return (
        <>
            <PageMeta
                title="Careers | Tribus TSG"
                description="Discover opportunities to grow, contribute and build your future with Tribus TSG."
                path="/careers"
            />

            <main
                id="main-content"
                className="min-w-0 overflow-hidden bg-[#f7f6f2] text-[#13243a]"
            >
                {/* HERO */}
                <section className="relative overflow-hidden bg-[#091729] text-white">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(199,151,65,0.15),transparent_34%)]" />

                    <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-9 px-5 pb-12 pt-[calc(76px+2rem)] sm:grid-cols-[1.05fr_0.95fr] sm:px-8 sm:pb-14 sm:pt-[calc(76px+2rem)] lg:min-h-[650px] lg:gap-14 lg:px-14 lg:py-16 xl:px-20">
                        {/* TEXT CONTENT */}
                        <div className="relative z-10 max-w-2xl">
                            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.23em] text-amber-400">
                                <span className="h-px w-9 bg-amber-400" />
                                People / Careers
                            </div>

                            <h1 className="font-heading text-[clamp(2.8rem,5.5vw,5.8rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
                                Work with
                                <span className="mt-2 block text-amber-400">
                                    purpose.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                                Great work starts with great people. Join a
                                team bringing together technology, security,
                                training and innovation to deliver solutions
                                that matter.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-5">
                                <a
                                    href="#opportunities"
                                    className="inline-flex min-h-12 items-center gap-3 bg-amber-500 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#091729] transition hover:bg-white"
                                >
                                    Explore opportunities
                                    <ArrowUpRight size={17} />
                                </a>

                                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-white/45">
                                    Discover what is possible.
                                </span>
                            </div>

                            <div className="mt-10 hidden items-center gap-5 border-t border-white/15 pt-6 sm:flex">
                                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                                    Tribus TSG
                                </span>
                                <span className="h-px w-10 bg-white/25" />
                                <span className="text-[10px] uppercase tracking-[0.15em] text-white/45">
                                    The Solutions Group
                                </span>
                            </div>
                        </div>

                        {/* CAREERS IMAGE */}
                        <div className="relative mx-auto w-full max-w-[680px] sm:ml-auto">
                            <div className="absolute -right-2 -top-2 h-full w-full border border-amber-400/60 sm:-right-3 sm:-top-3" />

                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a2c40]">
                                <img
                                    src={careersImage}
                                    alt="Tribus TSG"
                                    loading="eager"
                                    fetchPriority="high"
                                    decoding="async"
                                    className="h-full w-full object-cover object-center"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#091729]/85 via-transparent to-[#091729]/5" />

                                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 lg:p-8">
                                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400">
                                        The people behind progress
                                    </p>

                                    <p className="mt-3 max-w-sm font-heading text-xl font-semibold leading-tight text-white sm:text-2xl lg:text-3xl">
                                        Different strengths.
                                        <span className="block text-white/65">
                                            One shared vision.
                                        </span>
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -bottom-3 -left-3 hidden h-16 w-16 border-b border-l border-amber-400/60 sm:block" />
                        </div>
                    </div>

                    <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-amber-300 to-transparent" />
                </section>

                {/* INTRODUCTION */}
                <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
                    <div className="mx-auto grid w-full max-w-[1500px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-800">
                                More than a workplace
                            </p>

                            <h2 className="mt-5 max-w-md font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#13243a] sm:text-4xl">
                                Bring your perspective.
                                <span className="text-slate-400">
                                    {' '}Make a difference.
                                </span>
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                                At Tribus TSG, we believe meaningful progress
                                comes from people with different experiences,
                                ideas and capabilities. Our work spans multiple
                                sectors, creating opportunities to learn,
                                contribute and solve real-world challenges.
                            </p>

                            <div className="mt-9 grid gap-7 border-t border-slate-200 pt-7 sm:grid-cols-3">
                                {benefits.map((benefit) => (
                                    <div key={benefit.number}>
                                        <span className="text-xs font-bold tracking-widest text-amber-700">
                                            {benefit.number}
                                        </span>

                                        <h3 className="mt-3 text-sm font-bold text-[#13243a]">
                                            {benefit.title}
                                        </h3>

                                        <p className="mt-2 text-xs leading-6 text-slate-500">
                                            {benefit.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* OPEN POSITIONS */}
                <section
                    id="opportunities"
                    className="scroll-mt-24 bg-[#f0efe9] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
                >
                    <div className="mx-auto w-full max-w-[1500px]">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-800">
                                    Find your place
                                </p>

                                <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.04em] text-[#13243a] sm:text-4xl">
                                    Opportunities
                                </h2>

                                <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">
                                    Explore our current openings and take
                                    the next step in your professional journey.
                                </p>
                            </div>

                            {!loading && !error && openings.length > 0 && (
                                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                                    {String(openings.length).padStart(2, '0')}{' '}
                                    opportunities available
                                </p>
                            )}
                        </div>

                        <div className="mt-10 border-t border-slate-300">
                            {loading ? (
                                <div className="divide-y divide-slate-200">
                                    {[1, 2, 3].map((item) => (
                                        <div
                                            key={item}
                                            className="animate-pulse py-9"
                                        >
                                            <div className="h-5 w-1/3 rounded bg-slate-200" />
                                            <div className="mt-4 h-4 w-1/2 rounded bg-slate-200" />
                                        </div>
                                    ))}
                                </div>
                            ) : error ? (
                                <div
                                    role="alert"
                                    className="bg-white px-6 py-8 text-sm text-red-700"
                                >
                                    {error}
                                </div>
                            ) : openings.length === 0 ? (
                                <div className="bg-white px-6 py-16 text-center sm:py-20">
                                    <BriefcaseBusiness
                                        size={30}
                                        strokeWidth={1.4}
                                        className="mx-auto text-amber-700"
                                    />

                                    <h3 className="mt-5 font-heading text-xl font-semibold text-[#13243a]">
                                        No current openings
                                    </h3>

                                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                                        There are no active vacancies at the
                                        moment. Please revisit this page as
                                        new opportunities become available.
                                    </p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-300">
                                    {openings.map((opening, index) => (
                                        <article
                                            key={opening.id}
                                            className="group grid gap-5 py-8 transition-colors hover:bg-white/70 sm:grid-cols-[60px_1fr_auto] sm:items-center sm:px-5"
                                        >
                                            <span className="font-heading text-sm font-semibold text-amber-700">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>

                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <h3 className="font-heading text-xl font-semibold text-[#13243a] transition group-hover:text-amber-800 sm:text-2xl">
                                                        {opening.title}
                                                    </h3>

                                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">
                                                        Open
                                                    </span>
                                                </div>

                                                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                                                    <span>
                                                        {opening.department}
                                                    </span>

                                                    <span className="inline-flex items-center gap-1.5">
                                                        <MapPin size={13} />
                                                        {opening.location}
                                                    </span>

                                                    <span>
                                                        {opening.employmentType}
                                                    </span>
                                                </div>
                                            </div>

                                            <Link
                                                to={`/careers/${opening.slug}`}
                                                className="inline-flex w-fit items-center gap-2 border-b border-amber-600 pb-1.5 text-sm font-bold text-[#13243a] transition hover:gap-4 hover:text-amber-800"
                                            >
                                                View position
                                                <ArrowRight size={16} />
                                            </Link>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="relative overflow-hidden bg-[#091729] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/7" />
                    <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-amber-400/15" />

                    <div className="relative mx-auto flex w-full max-w-[1500px] flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400">
                                Your journey starts here
                            </p>

                            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                                Be part of what comes next.
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                                Explore opportunities to bring your skills,
                                ideas and ambition to Tribus TSG.
                            </p>
                        </div>

                        <a
                            href="#opportunities"
                            className="inline-flex w-fit shrink-0 items-center gap-3 border border-amber-400 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400 transition hover:bg-amber-400 hover:text-[#091729]"
                        >
                            Find your opportunity
                            <MoveUpRight size={17} />
                        </a>
                    </div>
                </section>
            </main>
        </>
    )
}
