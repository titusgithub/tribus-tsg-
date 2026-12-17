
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
                ) return

                setError(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to load current opportunities.'
                )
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
                description="Discover opportunities to grow, contribute and build your future with Tribus TSG."
                path="/careers"
            />

            <main id="main-content" className="overflow-hidden bg-[#f7f6f2]">

                {/* HERO */}
                <section className="px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:pb-24">
                    <div className="mx-auto max-w-7xl">

                        <div className="mb-10 flex items-center justify-between">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-800">
                                People / Careers
                            </p>
                            <span className="hidden text-xs font-medium text-slate-500 sm:block">
                                Opportunities at Tribus TSG
                            </span>
                        </div>

                        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

                            <div className="relative z-10">
                                <h1 className="font-heading text-[clamp(3.2rem,6.5vw,6.2rem)] font-bold leading-[0.99] tracking-[-0.055em] text-[#13243a]">
                                    Work with
                                    <span className="block text-amber-700">
                                        purpose.
                                    </span>
                                </h1>

                                <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
                                    Great work starts with great people.
                                    Join a team bringing together technology,
                                    security, training and innovation to
                                    deliver solutions that matter.
                                </p>

                                <div className="mt-9 flex flex-wrap items-center gap-6">
                                    <a
                                        href="#opportunities"
                                        className="inline-flex items-center gap-3 bg-[#13243a] px-6 py-4 text-sm font-bold text-white transition hover:bg-amber-700"
                                    >
                                        Explore opportunities
                                        <ArrowUpRight size={17} />
                                    </a>

                                    <span className="text-xs font-medium text-slate-500">
                                        Discover what is possible.
                                    </span>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="relative aspect-[5/4] overflow-hidden bg-[#d8d8d1]">
                                    <img
                                        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
                                        alt="Professionals collaborating in a workplace"
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#13243a]/45 via-transparent to-transparent" />

                                    <div className="absolute bottom-7 left-7 text-white">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                                            The people behind progress
                                        </p>
                                        <p className="mt-2 max-w-xs font-heading text-2xl font-bold leading-tight">
                                            Different strengths.
                                            One shared vision.
                                        </p>
                                    </div>
                                </div>

                                <div className="absolute -bottom-5 -left-4 hidden border border-[#f7f6f2] bg-amber-500 px-6 py-5 sm:block lg:-left-8">
                                    <p className="text-xs font-bold uppercase tracking-widest text-[#13243a]">
                                        Tribus TSG
                                    </p>
                                    <p className="mt-1 text-[10px] text-[#13243a]/75">
                                        The Solutions Group
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* INTRODUCTION */}
                <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-800">
                                More than a workplace
                            </p>
                            <h2 className="mt-5 max-w-md font-heading text-3xl font-bold leading-tight tracking-tight text-[#13243a] sm:text-4xl">
                                Bring your perspective.
                                <span className="text-slate-400"> Make a difference.</span>
                            </h2>
                        </div>

                        <div>
                            <p className="text-base leading-8 text-slate-600">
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
                    className="scroll-mt-20 bg-[#f0efe9] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
                >
                    <div className="mx-auto max-w-7xl">

                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-800">
                                    Find your place
                                </p>
                                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#13243a] sm:text-4xl">
                                    Opportunities
                                </h2>
                                <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">
                                    Explore our current openings and take
                                    the next step in your professional journey.
                                </p>
                            </div>

                            {!loading && !error && openings.length > 0 && (
                                <p className="text-sm text-slate-500">
                                    {String(openings.length).padStart(2, '0')} opportunities available
                                </p>
                            )}
                        </div>

                        <div className="mt-10 border-t border-slate-300">

                            {loading ? (
                                <div className="divide-y divide-slate-200">
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className="animate-pulse py-9">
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
                                    <h3 className="mt-5 font-heading text-xl font-bold text-[#13243a]">
                                        No current openings
                                    </h3>
                                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                                        There are no active vacancies at the moment.
                                        Please revisit this page as new opportunities
                                        become available.
                                    </p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-300">
                                    {openings.map((opening, index) => (
                                        <article
                                            key={opening.id}
                                            className="group grid gap-6 bg-transparent py-8 transition-colors hover:bg-white/70 sm:grid-cols-[60px_1fr_auto] sm:items-center sm:px-5"
                                        >
                                            <span className="font-heading text-sm font-semibold text-amber-700">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>

                                            <div>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <h3 className="font-heading text-xl font-bold text-[#13243a] transition group-hover:text-amber-800 sm:text-2xl">
                                                        {opening.title}
                                                    </h3>
                                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">
                                                        Open
                                                    </span>
                                                </div>

                                                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                                                    <span>{opening.department}</span>
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <MapPin size={13} />
                                                        {opening.location}
                                                    </span>
                                                    <span>{opening.employmentType}</span>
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
                <section className="bg-[#13243a] px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
                                Your journey starts here
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                Be part of what comes next.
                            </h2>
                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                                Explore opportunities to bring your skills,
                                ideas and ambition to Tribus TSG.
                            </p>
                        </div>

                        <a
                            href="#opportunities"
                            className="inline-flex w-fit shrink-0 items-center gap-3 bg-amber-500 px-6 py-4 text-sm font-bold text-[#13243a] transition hover:bg-amber-400"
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
