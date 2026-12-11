import {
    ArrowUpRight,
    Compass,
    GraduationCap,
    HeartHandshake,
    Lightbulb,
    Server,
    ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'

const capabilities = [
    {
        icon: ShieldCheck,
        title: 'Security & assurance',
        description:
            'CCTV, access control, alarms, system integration and maintenance, alongside security assessments and advisory.',
    },
    {
        icon: Server,
        title: 'ICT infrastructure & support',
        description:
            'ICT infrastructure, unified communications and technical support.',
    },
    {
        icon: GraduationCap,
        title: 'Training & preparedness',
        description:
            'Specialist safety and security-awareness learning, including preparedness and emergency-response training.',
    },
    {
        icon: Lightbulb,
        title: 'Consultancy & specialist services',
        description:
            'Technology and security consultancy, practical solution planning, branding and related creative services.',
    },
]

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
                <PageHero
                    eyebrow="About Tribus TSG"
                    title="Technology and expertise in service of sustainable value."
                    description="Tribus TSG is a social enterprise bringing together security, technology, consultancy, specialist training and related services."
                    image={`${import.meta.env.BASE_URL}images/ict-infrastructure.jpg`}
                    imageAlt="A video-conferencing workstation with remote participants"
                    imageLabel="Connected technology and specialist services"
                />

                <section className="px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:gap-16 sm:gap-10">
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
                                Tribus TSG’s portfolio includes man-guarding,
                                facilities management, corporate cleaning, physical
                                security systems and security assessments, as well as
                                ICT infrastructure, technical support and consultancy.
                                It also includes specialist safety and security
                                training, branding and creative services.
                            </p>
                            <p>
                                The company profile describes work across assessment,
                                planning, implementation, integration, training and
                                maintenance. Together, these capabilities cover more
                                than equipment alone: they include the advice, skills
                                and ongoing support that help organisations use their
                                systems effectively.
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

                <section className="bg-brand-light px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 max-w-2xl sm:mb-10">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                A broad service portfolio
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                                Connected capabilities for organisational needs.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Tribus TSG’s profile brings together technical delivery,
                                advice and learning across four complementary areas.
                            </p>
                        </div>
                        <div className="grid gap-5 md:grid-cols-2">
                            {capabilities.map(
                                ({ icon: Icon, title, description }, index) => (
                                    <article
                                        key={title}
                                        className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:gap-5 sm:p-7"
                                    >
                                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                                            <Icon size={21} />
                                        </span>
                                        <div>
                                            <p className="text-xs font-bold tracking-[0.16em] text-amber-700">
                                                0{index + 1}
                                            </p>
                                            <h3 className="mt-2 font-heading text-lg font-bold text-slate-950">
                                                {title}
                                            </h3>
                                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                                {description}
                                            </p>
                                        </div>
                                    </article>
                                ),
                            )}
                        </div>
                    </div>
                </section>

                <section className="bg-white px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 max-w-2xl sm:mb-10">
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
                                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
                                >
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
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

                <section className="bg-brand-light px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-20">
                    <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 md:flex-row md:items-center md:justify-between md:p-10">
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
                            className="inline-flex w-fit items-center gap-3 rounded-xl bg-brand-navy px-6 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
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
