
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import IntegratedCapabilities from '../components/IntegratedCapabilities'
import PageMeta from '../components/PageMeta'

const values = [
    {
        letter: 'T',
        title: 'Trust',
        description:
            'We act with discretion, reliability and professionalism in every engagement.',
    },
    {
        letter: 'R',
        title: 'Resilience',
        description:
            'We strengthen readiness, continuity and confidence in complex environments.',
    },
    {
        letter: 'I',
        title: 'Integration',
        description:
            'We connect people, expertise, technology and equipment into coordinated solutions.',
    },
    {
        letter: 'B',
        title: 'Beyond Client Expectations',
        description:
            'We anticipate client needs and develop practical solutions that go further.',
    },
    {
        letter: 'E',
        title: 'Excellence',
        description:
            'We uphold high standards through performance, accountability and continuous improvement.',
    },
]

export default function ServicesPage() {
    return (
        <>
            <PageMeta
                title="Our Services | Tribus TSG"
                description="Discover how Tribus TSG integrates specialist training, technology, facilities management, HR services, branding and manufacturing to deliver safety, security and resilience."
                path="/services"
            />

            <main id="main-content" className="overflow-hidden bg-white">
                {/* HERO */}
                <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#091729] text-white lg:h-[100svh] lg:min-h-[680px] lg:max-h-[900px]">
                    <div className="absolute inset-0 -z-20">
                        <img
                            src={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                            alt="Integrated security and technology operations"
                            className="h-full w-full object-cover object-center opacity-35"
                        />
                    </div>

                    <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#091729] via-[#091729]/90 to-[#091729]/50" />
                    <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#091729]/85 via-transparent to-[#091729]/25" />

                    <div className="pointer-events-none absolute -right-40 top-1/4 -z-10 size-[540px] rounded-full border border-white/[0.07]" />
                    <div className="pointer-events-none absolute -right-20 top-[30%] -z-10 size-[380px] rounded-full border border-brand-gold/15" />

                    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-8 pt-[100px] sm:px-8 sm:pt-[110px] lg:px-12 lg:pb-5 lg:pt-[76px]">
                        <div className="max-w-4xl">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <span className="text-[9px] font-bold uppercase tracking-[0.23em] text-brand-gold sm:text-[10px]">
                                    Our services / Tribus TSG
                                </span>
                            </div>

                            <h1 className="mt-5 font-heading text-[clamp(2.25rem,5.5vw,5.2rem)] font-bold leading-[1.03] tracking-[-0.045em]">
                                Specialist capabilities.
                                <span className="mt-1 block text-brand-gold">
                                    One integrated approach.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                                We bring together trusted people, specialist
                                expertise, technology and equipment to help
                                organisations operate safely, securely and
                                resiliently in complex environments.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-5">
                                <a
                                    href="#integrated-model"
                                    className="group inline-flex min-h-11 items-center gap-3 rounded-sm bg-brand-gold px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#091729] transition hover:bg-amber-300 sm:text-xs"
                                >
                                    Explore our capabilities
                                    <ArrowDown
                                        size={16}
                                        className="transition group-hover:translate-y-1"
                                    />
                                </a>

                                <Link
                                    to="/contact"
                                    className="group inline-flex items-center gap-2 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:text-brand-gold sm:text-xs"
                                >
                                    Talk to our team
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>

                        <div className="mt-9 grid max-w-3xl grid-cols-2 gap-x-5 gap-y-3 border-t border-white/15 pt-4 sm:grid-cols-4 sm:gap-6 lg:mt-8">
                            {[
                                ['01', 'Specialist training'],
                                ['02', 'Integrated technology'],
                                ['03', 'Facilities & HR'],
                                ['04', 'Branding & manufacturing'],
                            ].map(([number, title]) => (
                                <div key={number}>
                                    <span className="text-[9px] font-bold tracking-wider text-brand-gold">
                                        {number}
                                    </span>
                                    <p className="mt-1 text-xs font-semibold leading-5 text-slate-200">
                                        {title}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INTRODUCTION */}
                <section className="relative bg-[#F7F7F5] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-slate-500">
                                    The Tribus approach
                                </span>
                            </div>

                            <h2 className="mt-6 max-w-lg font-heading text-3xl font-bold leading-[1.15] tracking-tight text-[#10223A] sm:text-4xl lg:text-5xl">
                                Different capabilities.
                                <span className="mt-2 block text-amber-700">
                                    One trusted partner.
                                </span>
                            </h2>

                            <div className="mt-8 flex items-center gap-3">
                                <span className="h-px w-12 bg-brand-gold" />
                                <span className="text-xs font-bold uppercase tracking-wider text-[#10223A]">
                                    Integrated protection
                                </span>
                            </div>
                        </div>

                        <div className="lg:border-l lg:border-slate-200 lg:pl-12">
                            <p className="text-lg font-medium leading-8 text-[#10223A] sm:text-xl sm:leading-9">
                                Tribus is an integrated safety, security and
                                resilience partner for organisations operating
                                in high-risk and regulated environments.
                            </p>

                            <p className="mt-6 text-sm leading-8 text-slate-600">
                                We coordinate physical security, technology,
                                specialist training, facilities management,
                                workforce services and manufacturing through
                                one connected operating model.
                            </p>

                            <p className="mt-4 text-sm leading-8 text-slate-600">
                                This enables organisations to reduce
                                operational complexity, strengthen compliance
                                and protect what matters most across physical,
                                digital and operational environments.
                            </p>

                            <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#10223A] text-brand-gold">
                                    <ShieldCheck size={19} />
                                </span>
                                <div>
                                    <p className="text-sm font-bold text-[#10223A]">
                                        One coordinated partner
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Connected expertise. Practical delivery.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* INTEGRATED MODEL */}
                <div id="integrated-model">
                    <IntegratedCapabilities />
                </div>

                {/* TRIBE VALUES */}
                <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-9 bg-brand-gold" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-slate-500">
                                        What guides us
                                    </span>
                                </div>

                                <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#10223A] sm:text-4xl lg:text-5xl">
                                    The values behind our work.
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
                                    Our TRIBE values shape our decisions,
                                    relationships and commitment to delivering
                                    dependable solutions.
                                </p>
                            </div>

                            <p className="max-w-xs text-xs leading-6 text-slate-400 md:text-right">
                                Five principles. One standard of delivery.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
                            {values.map((value) => (
                                <article
                                    key={value.letter}
                                    className="group bg-[#FAFAF8] p-6 transition duration-300 hover:bg-[#10223A] sm:p-7 lg:min-h-64"
                                >
                                    <span className="font-heading text-5xl font-bold text-amber-600 transition group-hover:text-brand-gold">
                                        {value.letter}
                                    </span>

                                    <h3 className="mt-7 text-sm font-bold leading-5 text-[#10223A] transition group-hover:text-white">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-slate-500 transition group-hover:text-slate-300">
                                        {value.description}
                                    </p>

                                    <div className="mt-6 h-px w-8 bg-brand-gold transition-all duration-300 group-hover:w-14" />
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="relative isolate overflow-hidden bg-[#091729] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
                    <div className="pointer-events-none absolute -right-24 -top-40 -z-10 size-[480px] rounded-full border border-white/[0.06]" />
                    <div className="pointer-events-none absolute -right-8 -top-24 -z-10 size-[320px] rounded-full border border-brand-gold/15" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-brand-gold/40 to-transparent" />

                    <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-9 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-brand-gold">
                                    Work with Tribus
                                </span>
                            </div>

                            <h2 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                                Let's build a more secure and resilient
                                operation.
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
                                Speak to our team about your organisation's
                                security, technology, training or operational
                                requirements.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-4 self-start rounded-sm bg-brand-gold px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#091729] transition hover:bg-amber-300 md:self-center"
                        >
                            Discuss your requirements
                            <ArrowRight
                                size={17}
                                className="transition group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
