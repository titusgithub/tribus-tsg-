
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'

type ServiceCardProps = {
    service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
    const Icon = service.icon

    return (
        <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_16px_40px_rgba(15,23,42,0.09)] sm:rounded-2xl">
            <Link
                to={`/services/${service.slug}`}
                className="flex h-full min-w-0 flex-col"
                aria-label={`Learn more about ${service.title}`}
            >
                {/* Image */}
                <div className="relative aspect-16/10 max-h-56 min-h-0 w-full overflow-hidden bg-[#101c30] sm:aspect-video lg:aspect-16/10">
                    <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/15 to-slate-950/5" />

                    {/* Number */}
                    <span className="absolute right-4 top-4 font-heading text-3xl font-bold tracking-tight text-white/90 sm:right-5 sm:top-5 sm:text-4xl">
                        {service.number}
                    </span>

                    {/* Division information */}
                    <div className="absolute bottom-4 left-4 right-4 flex min-w-0 items-center gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/30 bg-slate-950/50 text-amber-300 backdrop-blur-sm transition-colors duration-300 group-hover:bg-amber-400 group-hover:text-slate-950 sm:h-11 sm:w-11">
                            <Icon size={20} strokeWidth={1.7} />
                        </span>

                        <span className="min-w-0 text-[9px] font-semibold uppercase leading-5 tracking-[0.16em] text-white sm:text-[10px] sm:tracking-[0.2em]">
                            {service.subtitle}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                    <div className="mb-4 h-0.5 w-9 shrink-0 bg-amber-500 transition-all duration-300 group-hover:w-16" />

                    <h3 className="font-heading text-lg font-bold leading-snug tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-amber-700 sm:text-xl">
                        {service.title}
                    </h3>

                    <p className="mt-3 text-[13px] leading-6 text-slate-600 sm:text-sm sm:leading-7">
                        {service.description}
                    </p>

                    {service.details.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2.5">
                            {service.details.slice(0, 3).map((detail) => (
                                <li
                                    key={detail}
                                    className="flex min-w-0 items-start gap-2 text-[11px] leading-5 text-slate-500"
                                >
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                                    <span>{detail}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Footer */}
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                        <span className="text-[9px] font-bold uppercase leading-5 tracking-[0.14em] text-slate-700 transition-colors group-hover:text-amber-700 sm:text-[10px] sm:tracking-[0.18em]">
                            Explore capability
                        </span>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950">
                            <ArrowUpRight size={17} strokeWidth={1.8} />
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    )
}
