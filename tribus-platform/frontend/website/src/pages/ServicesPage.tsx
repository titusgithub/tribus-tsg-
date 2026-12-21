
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
                <section className="relative isolate flex min-h-[480px] overflow-hidden bg-[#101c30] text-white sm:min-h-[520px] lg:min-h-[560px]">
                    <div className="absolute inset-0 -z-10">
                        <img
                            src={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                            alt="Integrated security and technology operations"
                            className="h-full w-full object-cover object-center opacity-30"
                        />

                        <div className="absolute inset-0 bg-linear-to-r from-[#101c30] via-[#101c30]/90 to-[#101c30]/55" />
                        <div className="absolute inset-0 bg-linear-to-t from-[#101c30]/80 via-transparent to-[#101c30]/20" />
                    </div>

                    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 lg:pt-36">
                        <div className="max-w-4xl">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-amber-400" />

                                <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-amber-300 sm:text-[10px]">
                                    What we do / Tribus TSG
                                </span>
                            </div>

                            <h1 className="mt-6 max-w-4xl font-heading text-[clamp(2.25rem,6vw,5rem)] font-bold leading-[1.06] tracking-[-0.04em]">
                                Specialist capabilities.
                                <span className="mt-1 block text-amber-400">
                                    One integrated approach.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                                We bring together trusted people, specialist
                                expertise, technology and equipment to help
                                organisations operate safely, securely and
                                resiliently in complex environments.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
                                <a
                                    href="#integrated-model"
                                    className="inline-flex min-h-11 items-center justify-center gap-3 bg-amber-400 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#101c30] transition hover:bg-amber-300 sm:px-6 sm:text-xs"
                                >
                                    Discover our model
                                    <ArrowDown size={16} />
                                </a>

                                <Link
                                    to="/contact"
                                    className="inline-flex min-h-11 items-center gap-2 border-b border-white/40 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:border-amber-400 hover:text-amber-300 sm:text-xs"
                                >
                                    Talk to our team
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* INTRODUCTION */}
                <section className="bg-[#f6f7f8] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
                    <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-amber-500" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                                    Our approach
                                </span>
                            </div>

                            <h2 className="mt-5 max-w-md font-heading text-3xl font-bold leading-tight tracking-tight text-[#142238] sm:text-4xl">
                                Different capabilities.
                                <span className="block text-amber-600">
                                    One trusted partner.
                                </span>
                            </h2>
                        </div>

                        <div>
                            <p className="text-base leading-8 text-slate-600">
                                Tribus is an integrated safety, security and
                                resilience partner for organisations operating
                                in high-risk and regulated environments.
                            </p>

                            <p className="mt-4 text-sm leading-7 text-slate-500">
                                Our model brings together physical security,
                                technology, specialist training, facilities
                                management and manufacturing. By coordinating
                                these capabilities, we help clients reduce
                                complexity, strengthen compliance and protect
                                what matters most.
                            </p>

                            <div className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#142238]">
                                <ShieldCheck
                                    size={19}
                                    className="text-amber-600"
                                />
                                Integrated protection. Operational resilience.
                            </div>
                        </div>
                    </div>
                </section>

                {/* SIGNATURE INTEGRATED MODEL */}
                <IntegratedCapabilities />

                {/* TRIBE VALUES */}
                <section className="bg-[#f5f6f8] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-amber-500" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                                    What guides us
                                </span>
                            </div>

                            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl">
                                The values behind our work.
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-slate-500">
                                Our TRIBE values shape how we work, how we
                                serve our clients and how we deliver on our
                                commitments.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
                            {values.map((value) => (
                                <div
                                    key={value.letter}
                                    className="border-t border-slate-300 pt-5"
                                >
                                    <span className="font-heading text-4xl font-bold text-amber-600">
                                        {value.letter}
                                    </span>

                                    <h3 className="mt-3 text-sm font-bold text-[#142238]">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-slate-500">
                                        {value.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="relative overflow-hidden bg-[#101c30] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
                    <div className="absolute -right-24 -top-32 size-96 rounded-full border border-white/5" />
                    <div className="absolute -right-12 -top-20 size-72 rounded-full border border-white/5" />

                    <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400">
                                Work with Tribus
                            </span>

                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                Let's build a more secure and resilient
                                operation.
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                                Speak to our team about your organisation's
                                security, technology, training or operational
                                requirements.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[#101c30] transition hover:bg-amber-300 sm:text-xs"
                        >
                            Contact our team
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
