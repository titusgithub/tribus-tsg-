import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { services } from '../data/services'

export default function Services() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="relative overflow-hidden bg-[#f5f6f8] py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                {/* SECTION INTRO */}
                <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-9 bg-amber-500" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500">
                                The Tribus portfolio
                            </span>
                        </div>

                        <h2
                            id="services-heading"
                            className="mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-[#142238] sm:text-4xl lg:text-5xl"
                        >
                            Specialist expertise.
                            <span className="block text-amber-600">
                                Connected solutions.
                            </span>
                        </h2>
                    </div>

                    <div className="lg:justify-self-end">
                        <p className="max-w-lg text-sm leading-7 text-slate-600">
                            Tribus brings together four specialist divisions
                            to help organisations manage risk, strengthen
                            readiness and protect what matters most.
                        </p>

                        <Link
                            to="/services"
                            className="mt-5 inline-flex items-center gap-2 border-b border-slate-400 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#142238] transition hover:border-amber-500 hover:text-amber-700"
                        >
                            Discover our approach
                            <ArrowUpRight size={15} />
                        </Link>
                    </div>
                </div>

                {/* DIVISION LIST */}
                <div className="mt-14 border-t border-slate-300 lg:mt-16">
                    {services.map((service) => {
                        const Icon = service.icon

                        return (
                            <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className="group grid gap-5 border-b border-slate-300 py-8 transition-colors hover:bg-white/70 sm:grid-cols-[72px_1fr_1fr_44px] sm:items-center sm:gap-7 sm:py-9"
                            >
                                {/* NUMBER */}
                                <span className="font-mono text-sm text-amber-700">
                                    {service.number}
                                </span>

                                {/* TITLE */}
                                <div className="min-w-0">
                                    <div className="mb-3 flex items-center gap-3">
                                        <Icon
                                            size={19}
                                            strokeWidth={1.6}
                                            className="shrink-0 text-amber-600"
                                        />

                                        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                                            Specialist division
                                        </span>
                                    </div>

                                    <h3 className="max-w-md font-heading text-xl font-bold leading-snug text-[#142238] transition-colors group-hover:text-amber-700 sm:text-2xl">
                                        {service.title}
                                    </h3>

                                    {service.subtitle && (
                                        <p className="mt-2 text-xs leading-6 text-slate-500">
                                            {service.subtitle}
                                        </p>
                                    )}
                                </div>

                                {/* DESCRIPTION */}
                                <div className="min-w-0">
                                    <p className="max-w-lg text-sm leading-7 text-slate-500">
                                        {service.description}
                                    </p>

                                    {service.benefit && (
                                        <p className="mt-3 text-xs font-semibold leading-5 text-[#142238]">
                                            {service.benefit}
                                        </p>
                                    )}
                                </div>

                                {/* ARROW */}
                                <span className="flex size-10 items-center justify-center border border-slate-300 text-[#142238] transition group-hover:border-amber-500 group-hover:bg-amber-400">
                                    <ArrowUpRight size={18} />
                                </span>
                            </Link>
                        )
                    })}
                </div>

                {/* BOTTOM CTA */}
                <div className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div>
                        <h3 className="font-heading text-xl font-bold text-[#142238] sm:text-2xl">
                            Every organisation has different requirements.
                        </h3>

                        <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                            Talk to our team about the right combination of
                            services for your operating environment.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#142238] px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-amber-500 hover:text-[#142238] sm:text-xs"
                    >
                        Discuss your requirements
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    )
}