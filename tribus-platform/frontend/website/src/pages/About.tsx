import { ArrowUpRight, Compass, HeartHandshake, Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'

const principles = [
    {
        icon: Compass,
        title: 'Purpose',
        description:
            'Tribus TSG describes itself as a social enterprise fostering sustainable value.',
    },
    {
        icon: HeartHandshake,
        title: 'Long-term aim',
        description:
            'The organisation states a target to empower over one million young people by 2030.',
    },
    {
        icon: Lightbulb,
        title: 'Service principles',
        description:
            'Its technical-services material highlights tailored solutions, quality, reliability and innovation.',
    },
]

export default function About() {
    return (
        <>
            <PageMeta
                title="About Tribus TSG | Purpose & Approach"
                description="Learn about Tribus TSG, a social enterprise fostering sustainable value through technology, security and specialist services."
                path="/about"
            />
            <main id="main-content" className="bg-white">
                <section className="bg-brand-navy px-5 pb-16 pt-36 text-white lg:px-8 lg:pb-20 lg:pt-44">
                    <div className="mx-auto max-w-7xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                            About Tribus TSG
                        </p>
                        <h1 className="mt-5 max-w-4xl font-heading text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                            Technology and expertise in service of sustainable value.
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
                            Tribus TSG is a social enterprise. Its work spans security,
                            technology, training and other specialist services.
                        </p>
                    </div>
                </section>

                <section className="px-5 py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Who we are
                            </p>
                            <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                                Practical services for organisational needs.
                            </h2>
                        </div>
                        <div className="space-y-5 text-sm leading-7 text-slate-600">
                            <p>
                                Tribus TSG’s published portfolio includes CCTV
                                surveillance, access control, networking and structured
                                cabling, ICT services, consultancy, specialist training,
                                and branding.
                            </p>
                            <p>
                                This page uses the organisation’s published description
                                and public service material. It does not assign formal
                                mission or values statements that we could not verify.
                            </p>
                            <Link
                                to="/services"
                                className="group inline-flex items-center gap-2 border-b border-amber-500 pb-2 font-bold text-brand-navy transition hover:text-amber-700"
                            >
                                Explore the services
                                <ArrowUpRight
                                    size={15}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="bg-[#f3f5f8] px-5 py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Purpose & principles
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                                What Tribus TSG says guides its work.
                            </h2>
                        </div>
                        <div className="grid gap-5 md:grid-cols-3">
                            {principles.map(({ icon: Icon, title, description }) => (
                                <article
                                    key={title}
                                    className="border border-slate-200 bg-white p-7"
                                >
                                    <span className="flex h-11 w-11 items-center justify-center bg-amber-50 text-amber-700">
                                        <Icon size={21} />
                                    </span>
                                    <h3 className="mt-5 font-heading text-lg font-bold text-slate-950">
                                        {title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white px-5 py-16 lg:px-8 lg:py-20">
                    <div className="mx-auto flex max-w-7xl flex-col gap-6 border-y border-slate-200 py-8 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Work with Tribus TSG
                            </p>
                            <h2 className="mt-3 font-heading text-2xl font-bold text-slate-950 sm:text-3xl">
                                Explore the services or make an enquiry.
                            </h2>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex w-fit items-center gap-3 bg-brand-navy px-6 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
                        >
                            Contact
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
