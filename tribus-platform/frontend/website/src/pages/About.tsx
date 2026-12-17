
import {
    ArrowRight,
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

const capabilities = [
    {
        number: '01',
        icon: ShieldCheck,
        title: 'Security & assurance',
        description:
            'CCTV, access control, alarms, system integration and maintenance, alongside security assessments and advisory.',
        keywords: 'SURVEILLANCE / ACCESS CONTROL / PROTECTION',
    },
    {
        number: '02',
        icon: Server,
        title: 'ICT infrastructure & support',
        description:
            'ICT infrastructure, unified communications and technical support that help organisations stay connected and operational.',
        keywords: 'INFRASTRUCTURE / CONNECTIVITY / SUPPORT',
    },
    {
        number: '03',
        icon: GraduationCap,
        title: 'Training & preparedness',
        description:
            'Specialist safety and security-awareness learning, including preparedness and emergency-response training.',
        keywords: 'LEARNING / SAFETY / PREPAREDNESS',
    },
    {
        number: '04',
        icon: Lightbulb,
        title: 'Consultancy & specialist services',
        description:
            'Technology and security consultancy, practical solution planning, branding and related creative services.',
        keywords: 'CONSULTANCY / STRATEGY / CREATIVE',
    },
]

const principles = [
    {
        number: '01',
        icon: Compass,
        title: 'Purpose',
        description:
            'Tribus TSG describes itself as a social enterprise fostering sustainable value.',
    },
    {
        number: '02',
        icon: HeartHandshake,
        title: 'Long-term aim',
        description:
            'The organisation states a target to empower over one million young people by 2030.',
    },
    {
        number: '03',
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

            <main id="main-content" className="overflow-hidden bg-white">
                {/* Bespoke editorial hero */}
                <section className="relative isolate overflow-hidden bg-brand-navy text-white">
                    <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] bg-[radial-gradient(rgba(255,255,255,.5)_1px,transparent_1px)] bg-size-[25px_25px]" />
                    <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[400px] w-[400px] rounded-full border border-white/10" />

                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:min-h-[690px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-28">
                        <div className="relative z-10">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-10 bg-brand-gold" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                                    About Tribus TSG
                                </p>
                            </div>

                            <h1 className="mt-7 max-w-2xl font-heading text-[42px] font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[70px]">
                                Expertise that
                                <span className="block text-brand-gold">
                                    connects.
                                </span>
                                <span className="block">Solutions that</span>
                                <span className="block">move us forward.</span>
                            </h1>

                            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                                Tribus TSG is a social enterprise bringing
                                together security, technology, consultancy,
                                specialist training and related services.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-3">
                                <Link
                                    to="/services"
                                    className="group inline-flex min-h-12 items-center gap-3 bg-brand-gold px-6 text-xs font-bold text-brand-navy transition-colors hover:bg-amber-300"
                                >
                                    Discover our services
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex min-h-12 items-center gap-3 border border-white/30 px-6 text-xs font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                                >
                                    Talk to our team
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>

                            <div className="mt-12 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/15 pt-6">
                                {['Security', 'Technology', 'Training', 'Consultancy'].map(
                                    (item) => (
                                        <span
                                            key={item}
                                            className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400"
                                        >
                                            {item}
                                        </span>
                                    ),
                                )}
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
                            <div className="absolute -inset-3 rotate-2 border border-brand-gold/40" />

                            <figure className="relative overflow-hidden border border-white/15 bg-brand-slate">
                                <img
                                    src={`${import.meta.env.BASE_URL}images/ict-infrastructure.jpg`}
                                    alt="A video-conferencing workstation with remote participants"
                                    fetchPriority="high"
                                    decoding="async"
                                    className="aspect-[4/4.5] w-full object-cover sm:aspect-[5/4.5] lg:aspect-[4/5] lg:max-h-[560px]"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-[#07111f]/90 via-[#07111f]/10 to-transparent" />

                                <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                    <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                        Our approach
                                    </span>
                                    <p className="mt-3 max-w-sm font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
                                        Bringing people, technology and expertise together.
                                    </p>
                                </figcaption>
                            </figure>

                            <div className="absolute -bottom-7 -left-3 hidden border border-white/15 bg-brand-navy p-5 shadow-2xl sm:block lg:-left-10">
                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                    Tribus TSG
                                </p>
                                <p className="mt-2 font-heading text-lg font-semibold text-white">
                                    Integrated expertise.
                                </p>
                            </div>

                            <span className="absolute -right-3 -top-3 h-12 w-12 border-r border-t border-brand-gold sm:-right-5 sm:-top-5 sm:h-20 sm:w-20" />
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-gold/70 to-transparent" />
                </section>

                {/* Introduction */}
                <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-8 lg:py-32">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                                01 / Who we are
                            </p>

                            <h2 className="mt-6 max-w-xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                More than individual services. A connected capability.
                            </h2>
                        </div>

                        <div className="lg:pt-2">
                            <p className="text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
                                Tribus TSG’s portfolio includes man-guarding,
                                facilities management, corporate cleaning,
                                physical security systems and security
                                assessments, as well as ICT infrastructure,
                                technical support and consultancy. It also
                                includes specialist safety and security
                                training, branding and creative services.
                            </p>

                            <p className="mt-6 text-sm leading-8 text-slate-500 sm:text-base">
                                The company profile describes work across
                                assessment, planning, implementation,
                                integration, training and maintenance. Together,
                                these capabilities cover more than equipment
                                alone: they include the advice, skills and
                                ongoing support that help organisations use
                                their systems effectively.
                            </p>

                            <Link
                                to="/services"
                                className="group mt-8 inline-flex items-center gap-3 border-b border-brand-gold pb-3 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:text-amber-700"
                            >
                                Explore our capabilities
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Capabilities */}
                <section className="bg-[#f2f4f6] px-5 py-20 sm:px-8 sm:py-24 lg:px-8 lg:py-32">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col justify-between gap-6 border-b border-slate-300 pb-9 sm:flex-row sm:items-end">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                                    02 / What we do
                                </p>
                                <h2 className="mt-5 max-w-2xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                    Different disciplines.
                                    <span className="block text-slate-400">
                                        One connected approach.
                                    </span>
                                </h2>
                            </div>

                            <p className="max-w-sm text-sm leading-7 text-slate-500">
                                A broad service portfolio designed to address
                                practical organisational needs.
                            </p>
                        </div>

                        <div className="mt-4">
                            {capabilities.map(
                                ({ number, icon: Icon, title, description, keywords }) => (
                                    <article
                                        key={number}
                                        className="group grid gap-5 border-b border-slate-300 py-8 transition-colors sm:grid-cols-[70px_1fr_1fr] sm:items-center sm:gap-8 sm:py-10 lg:grid-cols-[90px_1fr_1.1fr_40px]"
                                    >
                                        <span className="font-heading text-sm font-bold tracking-widest text-amber-700">
                                            {number}
                                        </span>

                                        <div className="flex items-center gap-4">
                                            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-slate-300 bg-white text-brand-navy transition-all duration-300 group-hover:border-brand-gold group-hover:bg-brand-navy group-hover:text-brand-gold">
                                                <Icon size={21} strokeWidth={1.6} />
                                            </span>

                                            <h3 className="max-w-xs font-heading text-xl font-bold leading-snug text-brand-navy sm:text-2xl">
                                                {title}
                                            </h3>
                                        </div>

                                        <div>
                                            <p className="max-w-lg text-sm leading-7 text-slate-600">
                                                {description}
                                            </p>
                                            <p className="mt-3 text-[9px] font-bold tracking-[0.14em] text-slate-400">
                                                {keywords}
                                            </p>
                                        </div>

                                        <Link
                                            to="/services"
                                            aria-label={`Explore ${title}`}
                                            className="hidden h-10 w-10 items-center justify-center border border-slate-300 text-brand-navy transition-all group-hover:border-brand-gold group-hover:bg-brand-gold lg:flex"
                                        >
                                            <ArrowUpRight size={17} />
                                        </Link>
                                    </article>
                                ),
                            )}
                        </div>
                    </div>
                </section>

                {/* Social purpose */}
                <section className="relative isolate overflow-hidden bg-brand-navy px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-8 lg:py-36">
                    <div className="pointer-events-none absolute -right-32 top-1/2 -z-10 h-[580px] w-[580px] -translate-y-1/2 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-12 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full border border-brand-gold/20" />

                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-20">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                03 / Purpose & impact
                            </p>

                            <h2 className="mt-7 max-w-2xl font-heading text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
                                Sustainable value goes beyond the work we do.
                            </h2>

                            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
                                Tribus TSG describes itself as a social
                                enterprise fostering sustainable value. Its
                                stated ambition connects organisational
                                services with a wider commitment to people
                                and opportunity.
                            </p>
                        </div>

                        <div className="relative border-l border-brand-gold/50 pl-7 sm:pl-10">
                            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                A long-term ambition
                            </p>

                            <p className="mt-5 font-heading text-6xl font-bold leading-none tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
                                1<span className="text-brand-gold">M+</span>
                            </p>

                            <p className="mt-5 max-w-xs font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                                Young people to empower by 2030.
                            </p>

                            <p className="mt-4 max-w-sm text-xs leading-6 text-slate-400">
                                The organisation’s stated long-term target.
                            </p>

                            <div className="mt-8 h-px w-full max-w-xs bg-white/15" />
                            <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                People / Opportunity / Sustainable value
                            </p>
                        </div>
                    </div>
                </section>

                {/* Principles */}
                <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-8 lg:py-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-12 max-w-2xl">
                            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                                04 / How we approach our work
                            </p>
                            <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                                The principles behind the services.
                            </h2>
                        </div>

                        <div className="grid border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-slate-200">
                            {principles.map(
                                ({ number, icon: Icon, title, description }) => (
                                    <article
                                        key={number}
                                        className="group py-8 md:px-7 lg:py-10 lg:first:pl-0 lg:last:pr-0"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-heading text-sm font-bold text-amber-700">
                                                {number}
                                            </span>
                                            <Icon
                                                size={23}
                                                strokeWidth={1.5}
                                                className="text-slate-400 transition-colors group-hover:text-amber-600"
                                            />
                                        </div>

                                        <h3 className="mt-8 font-heading text-xl font-bold text-brand-navy">
                                            {title}
                                        </h3>

                                        <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                                            {description}
                                        </p>
                                    </article>
                                ),
                            )}
                        </div>
                    </div>
                </section>

                {/* Closing statement */}
                <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-8">
                    <div className="relative mx-auto max-w-7xl overflow-hidden bg-brand-navy">
                        <img
                            src={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/95 to-brand-navy/65" />

                        <div className="relative grid gap-9 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:px-16 lg:py-20">
                            <div className="max-w-2xl">
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                    Start a conversation
                                </p>

                                <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                    Let’s build something that works.
                                </h2>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
                                    Explore the services offered by Tribus TSG
                                    or get in touch to discuss your organisation’s
                                    requirements.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    to="/services"
                                    className="inline-flex min-h-12 items-center gap-3 border border-white/30 px-5 text-xs font-bold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                                >
                                    Our services
                                    <ArrowUpRight size={16} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex min-h-12 items-center gap-3 bg-brand-gold px-5 text-xs font-bold text-brand-navy transition-colors hover:bg-amber-300"
                                >
                                    Make an enquiry
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
