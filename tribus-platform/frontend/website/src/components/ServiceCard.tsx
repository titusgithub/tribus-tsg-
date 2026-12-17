
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'

type ServiceCardProps = {
    service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
    const Icon = service.icon

    return (
        <article className="group relative flex h-full flex-col overflow-hidden border border-slate-200 bg-white transition-colors duration-300 hover:border-amber-500/70">
            <Link
                to={`/services/${service.slug}`}
                className="flex h-full flex-col"
                aria-label={`Learn more about ${service.title}`}
            >
                <div className="relative aspect-16/10 overflow-hidden bg-slate-200">
                    <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/65 via-slate-950/5 to-transparent" />

                    <span className="absolute right-5 top-5 font-heading text-4xl font-bold tracking-tight text-white/85">
                        {service.number}
                    </span>

                    <div className="absolute bottom-5 left-5 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center border border-white/30 bg-slate-950/50 text-amber-300 backdrop-blur-sm">
                            <Icon size={19} strokeWidth={1.7} />
                        </span>

                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                            {service.subtitle}
                        </span>
                    </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-4 h-px w-10 bg-amber-500 transition-all duration-300 group-hover:w-16" />

                    <h3 className="font-heading text-xl font-bold leading-snug tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-amber-700">
                        {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                        {service.description}
                    </p>

                    {service.details.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                            {service.details.slice(0, 3).map((detail) => (
                                <li
                                    key={detail}
                                    className="flex items-center gap-2 text-[11px] leading-5 text-slate-500"
                                >
                                    <span className="h-1 w-1 shrink-0 bg-amber-500" />
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    )}

                    <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-700 transition-colors group-hover:text-amber-700">
                            Explore capability
                        </span>

                        <span className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-700 transition-all duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950">
                            <ArrowUpRight size={17} strokeWidth={1.8} />
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    )
}
