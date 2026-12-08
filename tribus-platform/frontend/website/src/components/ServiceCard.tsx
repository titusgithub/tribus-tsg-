import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'

type ServiceCardProps = {
    service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
    const Icon = service.icon

    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_24px_60px_rgba(16,28,50,0.14)]">
            <Link
                to={`/services/${service.slug}`}
                className="block h-full"
                aria-label={`Learn more about ${service.title}`}
            >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    {service.imageCaption && (
                        <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-slate-950/55 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur">
                            {service.imageCaption}
                        </span>
                    )}
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/35 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                        <Icon size={16} className="text-amber-300" />
                        {service.subtitle}
                    </span>
                </div>

                <div className="flex min-h-[245px] flex-col p-6 sm:p-7">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                        {service.number} / Tribus TSG
                    </p>
                    <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-slate-950">
                        {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                        {service.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {service.details.slice(0, 3).map((detail) => (
                            <li
                                key={detail}
                                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] leading-5 text-slate-600"
                            >
                                {detail}
                            </li>
                        ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center justify-between gap-2 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-brand-navy transition group-hover:text-amber-700">
                        Explore service
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 transition group-hover:bg-amber-100">
                            <ArrowUpRight size={15} />
                        </span>
                    </span>
                </div>
            </Link>
        </article>
    )
}
