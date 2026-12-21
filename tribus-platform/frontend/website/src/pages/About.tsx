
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
        number: '01',
        letter: 'T',
        title: 'Trust',
        description:
            'We earn trust through discretion, reliability, professionalism and consistent delivery in environments where safety and security are critical.',
    },
    {
        number: '02',
        letter: 'R',
        title: 'Resilience',
        description:
            'We strengthen readiness, continuity and confidence so our clients can sustain performance in complex and high-pressure environments.',
    },
    {
        number: '03',
        letter: 'I',
        title: 'Integration',
        description:
            'We combine trusted people, specialist expertise, technology and equipment into solutions that are coordinated, practical and effective.',
    },
    {
        number: '04',
        letter: 'B',
        title: 'Beyond Client Expectations',
        description:
            'We are client-driven in our approach, anticipating needs, understanding risk and shaping solutions that go beyond expectations.',
    },
    {
        number: '05',
        letter: 'E',
        title: 'Excellence',
        description:
            'We pursue excellence through high standards, strong performance, professionalism and continuous improvement in everything we do.',
    },
]

export default function About() {
    return (
        <>
            <PageMeta
                title="About Us | Tribus TSG"
                description="Discover Tribus TSG, an integrated safety, security and resilience partner helping organisations operate securely, safely and confidently."
                path="/about"
            />

            <main className="min-w-0 overflow-hidden bg-white text-[#172536]">

                {/* HERO */}
                <section className="relative isolate overflow-hidden bg-[#101d2b]">
                    <div className="absolute inset-0 -z-10">
                        <img
                            src={`${import.meta.env.BASE_URL}images/ict-infrastructure.jpg`}
                            alt=""
                            className="h-full w-full object-cover opacity-25"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#101d2b] via-[#101d2b]/95 to-[#101d2b]/65" />
                    </div>

                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-28">
                        <div className="max-w-3xl">
                            <p className="mb-6 text-xs font-bold uppercase tracking-[0.28em] text-[#e9a83b]">
                                About Tribus TSG
                            </p>

                            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Protecting what matters most.
                                <span className="block text-[#e9a83b]">
                                    Enabling resilience.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                                Tribus is an integrated safety, security and
                                resilience partner for organisations operating
                                in high-risk and regulated environments,
                                powered by trusted people, specialist expertise
                                and coordinated delivery.
                            </p>

                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to="/services"
                                    className="inline-flex items-center justify-center gap-3 bg-[#e9a83b] px-7 py-4 text-sm font-bold text-[#142234] transition hover:bg-white"
                                >
                                    Explore our divisions
                                    <ArrowUpRight size={17} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-3 border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#e9a83b] hover:text-[#e9a83b]"
                                >
                                    Talk to our team
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                            <div className="relative aspect-[16/11] overflow-hidden">
                                <img
                                    src={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                                    alt="Integrated security and technology solutions"
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#101d2b]/55 to-transparent" />
                            </div>

                            <div className="absolute -bottom-5 left-4 right-4 border-l-4 border-[#e9a83b] bg-white p-5 shadow-xl sm:left-8 sm:right-8 sm:p-6">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a56b13]">
                                    Our approach
                                </p>
                                <p className="mt-2 text-lg font-semibold leading-snug text-[#172536] sm:text-xl">
                                    One integrated model. Connected
                                    capabilities. Greater confidence.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* WHO WE ARE */}
                <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b77b20]">
                                Who we are
                            </p>

                            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight tracking-tight text-[#172536] sm:text-4xl">
                                Expertise that connects. Solutions that
                                strengthen.
                            </h2>
                        </div>

                        <div className="space-y-6 text-base leading-8 text-slate-600">
                            <p>
                                Tribus helps organisations operate securely,
                                safely and compliantly across physical,
                                digital and operational environments.
                            </p>

                            <p>
                                Our model brings together physical security,
                                cyber, training, medical readiness, data
                                protection, enabling technology and the
                                production of specialist equipment and
                                apparel.
                            </p>

                            <p>
                                By coordinating these capabilities through
                                one integrated approach, we help clients
                                reduce complexity, strengthen compliance
                                and improve operational resilience.
                            </p>
                        </div>
                    </div>
                </section>

                {/* THE CHALLENGE */}
                <section className="bg-[#f4f6f8] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <img
                                src={`${import.meta.env.BASE_URL}images/security-guarding.png`}
                                alt="Professional security and operational support"
                                loading="lazy"
                                className="aspect-[16/10] w-full object-cover"
                            />
                        </div>

                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b77b20]">
                                The challenge we address
                            </p>

                            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#172536] sm:text-4xl">
                                Complex environments need connected
                                solutions.
                            </h2>

                            <p className="mt-6 leading-8 text-slate-600">
                                Organisations operating in high-risk and
                                regulated environments face increasing
                                pressure to manage safety, security,
                                compliance and resilience.
                            </p>

                            <p className="mt-4 leading-8 text-slate-600">
                                When these responsibilities are handled by
                                disconnected providers, gaps can emerge in
                                coordination, accountability and operational
                                readiness.
                            </p>

                            <p className="mt-4 leading-8 text-slate-600">
                                Tribus brings relevant capabilities together
                                through a coordinated model, helping
                                organisations manage risk and operate with
                                greater confidence.
                            </p>
                        </div>
                    </div>
                </section>

                {/* PURPOSE, MISSION AND VISION */}
                <section className="bg-[#101d2b] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10">
                    <div className="mx-auto max-w-7xl">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e9a83b]">
                                Our direction
                            </p>

                            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                                What drives Tribus
                            </h2>

                            <p className="mt-5 leading-8 text-slate-300">
                                Our purpose, mission and vision guide how
                                we serve clients, develop our capabilities
                                and contribute to more resilient
                                organisations.
                            </p>
                        </div>

                        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-8">
                            <div>
                                <Target className="text-[#e9a83b]" size={28} />
                                <h3 className="mt-6 text-xl font-semibold">
                                    Our Purpose
                                </h3>
                                <p className="mt-4 leading-7 text-slate-300">
                                    To protect life, property and data,
                                    strengthen organisations and enable
                                    resilience in complex environments.
                                </p>
                            </div>

                            <div>
                                <Compass className="text-[#e9a83b]" size={28} />
                                <h3 className="mt-6 text-xl font-semibold">
                                    Our Mission
                                </h3>
                                <p className="mt-4 leading-7 text-slate-300">
                                    To help organisations operate safely,
                                    securely and resiliently through
                                    integrated solutions that protect what
                                    matters most.
                                </p>
                            </div>

                            <div>
                                <Eye className="text-[#e9a83b]" size={28} />
                                <h3 className="mt-6 text-xl font-semibold">
                                    Our Vision
                                </h3>
                                <p className="mt-4 leading-7 text-slate-300">
                                    To set the standard for integrated
                                    safety, security and resilience in
                                    high-risk and regulated environments.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* WHAT WE DO */}
                <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b77b20]">
                                    What we do
                                </p>

                                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#172536] sm:text-4xl">
                                    Four specialist divisions.
                                    <span className="block text-slate-500">
                                        One integrated capability.
                                    </span>
                                </h2>
                            </div>

                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#a56b13] transition hover:gap-4"
                            >
                                Explore all services
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
                            {services.map((service) => (
                                <Link
                                    key={service.slug}
                                    to={`/services/${service.slug}`}
                                    className="group grid items-center gap-6 py-8 transition md:grid-cols-[100px_220px_1fr_32px] md:gap-8 lg:py-10"
                                >
                                    <span className="text-sm font-semibold tracking-widest text-[#b77b20]">
                                        {service.number}
                                    </span>

                                    <div className="overflow-hidden">
                                        <img
                                            src={service.image}
                                            alt={service.imageAlt}
                                            loading="lazy"
                                            decoding="async"
                                            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold text-[#172536] transition group-hover:text-[#a56b13] sm:text-2xl">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                                            {service.description}
                                        </p>

                                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#a56b13]">
                                            Explore division
                                            <ArrowRight size={15} />
                                        </span>
                                    </div>

                                    <ArrowUpRight
                                        size={22}
                                        className="hidden text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b77b20] md:block"
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* WHY TRIBUS */}
                <section className="bg-[#f4f6f8] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b77b20]">
                                Why Tribus
                            </p>

                            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#172536] sm:text-4xl">
                                A coordinated approach to complex
                                operational needs.
                            </h2>

                            <p className="mt-6 leading-8 text-slate-600">
                                Tribus combines trusted people, operational
                                expertise and specialist capabilities to
                                support organisations where safety,
                                security, compliance and resilience matter.
                            </p>

                            <p className="mt-4 leading-8 text-slate-600">
                                Rather than treating physical, digital,
                                people and compliance requirements as
                                separate concerns, we connect them through
                                a practical and coordinated delivery model.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                'Trusted approvals and professional delivery.',
                                'Operational security and specialist expertise.',
                                'Recognised safety and medical training capability.',
                                'Responsible data protection and technology integration.',
                                'Specialist equipment, apparel and manufacturing.',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex gap-4 border-b border-slate-200 pb-5"
                                >
                                    <CheckCircle2
                                        size={21}
                                        className="mt-1 shrink-0 text-[#b77b20]"
                                    />
                                    <p className="leading-7 text-slate-700">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* OFFICIAL TRIBE VALUES */}
                <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
                    <div className="mx-auto max-w-7xl">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b77b20]">
                                What guides us
                            </p>

                            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#172536] sm:text-4xl">
                                The TRIBE values
                            </h2>

                            <p className="mt-5 leading-8 text-slate-600">
                                Our values shape how we work, how we make
                                decisions and how we deliver for our clients.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {values.map((value) => (
                                <div
                                    key={value.number}
                                    className="border-t-2 border-[#e9a83b] pt-6"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold tracking-[0.2em] text-[#b77b20]">
                                            {value.number}
                                        </span>

                                        <span className="text-2xl font-bold text-[#e9a83b]">
                                            {value.letter}
                                        </span>
                                    </div>

                                    <h3 className="mt-6 text-xl font-semibold text-[#172536]">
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
                <section className="bg-[#101d2b] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e9a83b]">
                                Work with Tribus
                            </p>

                            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                                Let's strengthen what matters to your
                                organisation.
                            </h2>

                            <p className="mt-4 leading-7 text-slate-300">
                                Speak to our team about your operational
                                requirements and how our integrated
                                capabilities can support you.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#e9a83b] px-7 py-4 text-sm font-bold text-[#142234] transition hover:bg-white"
                        >
                            Contact Tribus
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
