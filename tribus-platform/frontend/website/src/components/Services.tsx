import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import ServiceCard from './ServiceCard'

export default function Services() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="relative overflow-hidden bg-[#f5f6f8] py-20 sm:py-24 lg:py-28"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-56 top-12 h-140 w-140 rounded-full border border-slate-200"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-28 h-90 w-90 rounded-full border border-slate-200/80"
            />

            <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
                <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5">
                    <div className="flex items-center gap-3">
                        <span className="h-px w-9 bg-brand-gold" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500">
                            Our capabilities
                        </span>
                    </div>

                    <span className="font-mono text-[10px] tracking-widest text-slate-400">
                        01 / {String(services.length).padStart(2, '0')}
                    </span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
                    <div className="max-w-3xl">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                            The Tribus TSG portfolio
                        </p>

                        <h2
                            id="services-heading"
                            className="mt-4 font-heading text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[58px]"
                        >
                            Different capabilities.
                            <span className="mt-2 block text-slate-400">
                                One integrated group.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-lg lg:justify-self-end">
                        <p className="text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                            From people and facilities to security
                            technology, ICT infrastructure, specialist
                            training and manufacturing, Tribus TSG brings
                            complementary capabilities together to meet
                            organisational needs.
                        </p>

                        <Link
                            to="/services"
                            className="group mt-6 inline-flex items-center gap-3 border-b border-brand-gold pb-2 text-xs font-bold text-brand-navy transition-colors hover:text-amber-700"
                        >
                            Explore the full portfolio
                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                </div>

                <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {services.map((service, index) => (
                        <div key={service.slug} className="relative">
                            <span className="pointer-events-none absolute right-5 top-5 z-10 font-mono text-[10px] tracking-widest text-white/80">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <ServiceCard service={service} />
                        </div>
                    ))}
                </div>

                <div className="mt-14 flex flex-col gap-5 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h3 className="font-heading text-xl font-semibold tracking-tight text-brand-navy">
                            Looking for a specific capability?
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Talk to our team about your organisation's
                            requirements.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="group inline-flex min-h-12 w-fit items-center gap-3 bg-brand-navy px-6 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-slate-800"
                    >
                        Discuss your requirements
                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    )
}
