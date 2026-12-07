import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'

type ServiceCardProps = {
    service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
    const Icon = service.icon

    return (
        <article className="group overflow-hidden border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_18px_42px_rgba(16,28,50,0.10)]">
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
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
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
                                className="border border-slate-200 px-2.5 py-1 text-[11px] leading-5 text-slate-600"
                            >
                                {detail}
                            </li>
                        ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-brand-navy transition group-hover:text-amber-700">
                        Explore service
                        <ArrowUpRight size={15} />
                    </span>
                </div>
            </Link>
        </article>
    )
}
