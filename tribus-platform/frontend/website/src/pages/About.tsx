
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Compass,
    Eye,
    Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageMeta from '../components/PageMeta'
import { services } from '../data/services'

const values = [
    {
        title: 'Trust',
        description:
            'We build lasting relationships through integrity, discretion and dependable delivery.',
    },
    {
        title: 'Resilience',
        description:
            'We help organisations prepare for challenges, adapt to change and maintain continuity.',
    },
    {
        title: 'Integration',
        description:
            'We connect people, expertise, technology and resources to deliver coordinated solutions.',
    },
    {
        title: 'Client Commitment',
        description:
            'We understand our clients’ needs and remain focused on practical, meaningful outcomes.',
    },
    {
        title: 'Excellence',
        description:
            'We uphold high standards through professionalism, accountability and continuous improvement.',
    },
]

const principles = [
    {
        icon: Target,
        number: '01',
        title: 'Our Purpose',
        description:
            'To protect life, property and data, strengthen organisations and enable resilience in complex environments.',
    },
    {
        icon: Compass,
        number: '02',
        title: 'Our Mission',
        description:
            'To help organisations operate safely, securely and resiliently through integrated solutions that protect what matters most.',
    },
    {
        icon: Eye,
        number: '03',
        title: 'Our Vision',
        description:
            'To set the standard for integrated safety, security and resilience in high-risk and regulated environments.',
    },
]

const imagePath = (filename: string) =>
    `${import.meta.env.BASE_URL}images/${filename}`

const sectionLabel =
    'text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold'

export default function About() {
    return (
        <>
            <PageMeta
                title="About Us | Tribus TSG"
                description="Discover Tribus TSG, an integrated safety, security and resilience partner delivering specialist training, integrated technologies, facilities management, HR, branding and manufacturing."
                path="/about"
            />

            <main id="main-content" className="overflow-hidden bg-brand-navy">
                {/* HERO */}
                <section className="relative bg-brand-navy pt-[76px] text-white">
                    <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage:
                                    'linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)',
                                backgroundSize: '58px 58px',
                            }}
                        />
                    </div>

                    <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-8 px-5 py-9 sm:grid-cols-[1.05fr_0.95fr] sm:px-8 sm:py-11 lg:min-h-[570px] lg:gap-12 lg:px-14 lg:py-12 xl:px-20">
                        <div className="max-w-2xl">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <p className={sectionLabel}>About Tribus TSG</p>
                            </div>

                            <h1 className="font-heading text-[clamp(2.25rem,4.2vw,4.5rem)] font-bold leading-[1.08] tracking-tight">
                                Protecting what matters.
                                <span className="mt-2 block text-brand-gold">
                                    Enabling resilience.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                                We are an integrated safety, security and
                                resilience partner helping organisations
                                operate securely, safely and confidently in
                                complex and regulated environments.
                            </p>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                                Through trusted people, specialist expertise
                                and coordinated delivery, we bring together
                                the capabilities organisations need to
                                protect what matters.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-5">
                                <Link
                                    to="/services"
                                    className="inline-flex items-center gap-2 bg-brand-gold px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-brand-navy transition hover:bg-amber-300 sm:px-6"
                                >
                                    Explore our services
                                    <ArrowUpRight size={15} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white transition hover:text-brand-gold"
                                >
                                    Contact us
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-[620px] sm:ml-auto">
                            <div className="absolute -right-2 -top-2 h-full w-full border border-brand-gold/40" />

                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#172b42]">
                                <img
                                    src={imagePath('ict-infrastructure.jpg')}
                                    alt="Technology and infrastructure operations"
                                    className="h-full w-full object-contain"
                                    fetchPriority="high"
                                    decoding="async"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 p-5 sm:p-7">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                        Our approach
                                    </p>
                                    <p className="mt-2 font-heading text-lg font-bold text-white sm:text-xl lg:text-2xl">
                                        People. Expertise. Technology.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-1 w-full bg-gradient-to-r from-brand-gold via-amber-300 to-transparent" />
                </section>

                {/* WHO WE ARE */}
                <section className="bg-white py-14 sm:py-16 lg:py-24">
                    <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 px-5 sm:grid-cols-[0.9fr_1.1fr] sm:px-8 lg:gap-20 lg:px-14 xl:px-20">
                        <div className="mx-auto w-full max-w-[620px]">
                            <div className="grid grid-cols-[1.05fr_0.95fr] items-center gap-4 sm:gap-5">
                                <div className="relative">
                                    <img
                                        src={imagePath('security-systems.jpg')}
                                        alt="Security technology and systems"
                                        className="aspect-[4/5] w-full bg-slate-100 object-contain"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <span className="absolute bottom-0 left-0 h-1 w-1/2 bg-brand-gold" />
                                </div>

                                <div className="flex flex-col gap-4 pt-8">
                                    <img
                                        src={imagePath('security-guarding.png')}
                                        alt="Professional security operations"
                                        className="aspect-[4/3] w-full bg-slate-100 object-contain"
                                        loading="lazy"
                                        decoding="async"
                                    />

                                    <div className="bg-brand-navy p-4 text-white sm:p-6">
                                        <p className="font-heading text-4xl font-bold text-brand-gold sm:text-5xl">
                                            04
                                        </p>
                                        <p className="mt-2 text-xs font-semibold leading-5 text-slate-200 sm:text-sm">
                                            Specialist service divisions
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="max-w-2xl">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                    Who we are
                                </p>
                            </div>

                            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                One partner connecting critical capabilities.
                            </h2>

                            <p className="mt-6 text-base leading-8 text-slate-600">
                                Tribus is an integrated safety, security and
                                resilience partner for organisations operating
                                in high-risk and regulated environments.
                                We bring together trusted people, specialist
                                expertise and coordinated delivery to help
                                organisations protect life, property and
                                information.
                            </p>

                            <p className="mt-4 text-base leading-8 text-slate-600">
                                Our capabilities span physical security,
                                cybersecurity, training, medical readiness,
                                data protection, enabling technology and
                                specialist production. By connecting these
                                areas, we help clients address operational
                                challenges through practical solutions.
                            </p>

                            <div className="mt-7 border-l-2 border-brand-gold pl-5">
                                <p className="font-heading text-base font-bold leading-relaxed text-brand-navy sm:text-lg">
                                    Integrated capabilities. Coordinated
                                    delivery. Stronger resilience.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* APPROACH */}
                <section className="relative bg-brand-navy py-14 text-white sm:py-16 lg:py-24">
                    <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-white/[0.035] to-transparent" />

                    <div className="relative mx-auto grid w-full max-w-[1600px] gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:gap-20 lg:px-14 xl:px-20">
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <p className={sectionLabel}>The Tribus approach</p>
                            </div>

                            <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                                Complex challenges need connected thinking.
                            </h2>

                            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
                                We bring people, expertise and technology
                                together to help organisations manage risk,
                                strengthen preparedness and maintain
                                operational continuity.
                            </p>
                        </div>

                        <div className="pt-2">
                            <p className="text-base leading-8 text-slate-300">
                                Organisations face growing demands around
                                safety, security, compliance and business
                                continuity. Managing these responsibilities
                                through disconnected providers can create
                                gaps in coordination and accountability.
                            </p>

                            <p className="mt-4 text-sm leading-7 text-slate-400 lg:text-base">
                                Our integrated model brings specialist
                                capabilities together, helping clients
                                simplify operations, strengthen preparedness
                                and manage risk more effectively.
                            </p>

                            <div className="mt-7 grid gap-x-6 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-2">
                                {[
                                    'Coordinated specialist capabilities',
                                    'Practical risk and compliance support',
                                    'Connected physical and digital solutions',
                                    'Stronger organisational readiness',
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2
                                            size={18}
                                            className="mt-1 shrink-0 text-brand-gold"
                                        />
                                        <span className="text-sm font-medium leading-6 text-white">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* PURPOSE, MISSION AND VISION */}
                <section className="bg-[#f4f5f6] py-14 sm:py-16 lg:py-24">
                    <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14 xl:px-20">
                        <div className="flex flex-col justify-between gap-5 border-b border-slate-300 pb-7 sm:flex-row sm:items-end">
                            <div>
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-9 bg-brand-gold" />
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                        Our direction
                                    </p>
                                </div>

                                <h2 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                    What drives us forward.
                                </h2>
                            </div>

                            <p className="max-w-md text-sm leading-7 text-slate-600 sm:text-base">
                                Our purpose, mission and vision shape how we
                                serve our clients and build lasting resilience.
                            </p>
                        </div>

                        <div className="grid gap-0 sm:grid-cols-3">
                            {principles.map((principle, index) => {
                                const Icon = principle.icon

                                return (
                                    <div
                                        key={principle.title}
                                        className={`py-7 sm:px-7 lg:py-10 ${
                                            index > 0
                                                ? 'border-t border-slate-300 sm:border-l sm:border-t-0'
                                                : ''
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <Icon
                                                size={27}
                                                strokeWidth={1.6}
                                                className="text-amber-700"
                                            />
                                            <span className="font-heading text-3xl font-bold text-slate-300">
                                                {principle.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 font-heading text-xl font-bold text-brand-navy">
                                            {principle.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-600 lg:text-base">
                                            {principle.description}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* WHAT WE DO */}
                <section className="bg-brand-navy py-14 text-white sm:py-16 lg:py-24">
                    <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14 xl:px-20">
                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div className="max-w-2xl">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-9 bg-brand-gold" />
                                    <p className={sectionLabel}>What we do</p>
                                </div>

                                <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                                    Four divisions.
                                    <span className="block text-brand-gold">
                                        One integrated partner.
                                    </span>
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                                    Four specialist divisions working together
                                    to meet different organisational needs.
                                </p>
                            </div>

                            <Link
                                to="/services"
                                className="inline-flex w-fit items-center gap-2 border-b border-brand-gold pb-2 text-xs font-bold uppercase tracking-wider text-white transition hover:text-brand-gold"
                            >
                                Explore all services
                                <ArrowUpRight size={15} />
                            </Link>
                        </div>

                        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
                            {services.map((service) => {
                                const Icon = service.icon

                                return (
                                    <Link
                                        key={service.slug}
                                        to={`/services/${service.slug}`}
                                        className="group grid min-w-0 grid-cols-[minmax(135px,0.8fr)_minmax(0,1.2fr)] overflow-hidden bg-[#172b42] transition-colors duration-300 hover:bg-[#203850] sm:grid-cols-[minmax(160px,0.8fr)_minmax(0,1.2fr)] lg:grid-cols-[minmax(190px,0.8fr)_minmax(0,1.2fr)]"
                                    >
                                        <div className="relative flex min-h-[170px] items-center justify-center overflow-hidden bg-[#203850] p-3 sm:min-h-[190px] lg:min-h-[220px]">
                                            <img
                                                src={service.image}
                                                alt={service.imageAlt}
                                                className="max-h-[155px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:max-h-[175px] lg:max-h-[200px]"
                                                loading="lazy"
                                                decoding="async"
                                            />

                                            <span className="absolute left-3 top-3 flex h-7 min-w-7 items-center justify-center bg-brand-gold px-2 text-[10px] font-bold text-brand-navy">
                                                {service.number}
                                            </span>
                                        </div>

                                        <div className="flex min-w-0 flex-col justify-center p-4 sm:p-5 lg:p-7">
                                            <div className="flex items-center gap-2 text-brand-gold">
                                                <Icon size={17} strokeWidth={1.7} />
                                                <span className="text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px]">
                                                    Service division
                                                </span>
                                            </div>

                                            <h3 className="mt-3 font-heading text-base font-bold leading-snug text-white transition-colors group-hover:text-brand-gold sm:text-lg lg:text-xl">
                                                {service.title}
                                            </h3>

                                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">
                                                {service.description}
                                            </p>

                                            <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                                                Discover more
                                                <ArrowUpRight size={13} />
                                            </span>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* VALUES */}
                <section className="bg-white py-14 sm:py-16 lg:py-24">
                    <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14 xl:px-20">
                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-9 bg-brand-gold" />
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                        Our values
                                    </p>
                                </div>

                                <h2 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                    Principles behind every decision.
                                </h2>
                            </div>

                            <p className="max-w-md text-sm leading-7 text-slate-600 sm:text-base">
                                The standards that guide our people,
                                relationships and delivery.
                            </p>
                        </div>

                        <div className="mt-9 grid border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-5">
                            {values.map((value, index) => (
                                <div
                                    key={value.title}
                                    className={`border-b border-slate-200 py-6 sm:px-5 lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 ${
                                        index % 2 === 1
                                            ? 'sm:border-r-0 lg:border-r'
                                            : ''
                                    }`}
                                >
                                    <span className="font-heading text-3xl font-bold text-brand-gold">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {value.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="bg-[#f4f5f6] px-5 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
                    <div className="relative mx-auto w-full max-w-[1600px] overflow-hidden bg-brand-navy px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[30px] border-white/[0.04]" />

                        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                            <div className="max-w-2xl">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-9 bg-brand-gold" />
                                    <p className={sectionLabel}>
                                        Let's work together
                                    </p>
                                </div>

                                <h2 className="mt-4 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                                    Let's protect what matters.
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                                    Speak to our team about your organisation's
                                    safety, security and operational requirements.
                                </p>
                            </div>

                            <Link
                                to="/contact"
                                className="inline-flex w-fit shrink-0 items-center gap-2 bg-brand-gold px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-navy transition hover:bg-amber-300"
                            >
                                Get in touch
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
