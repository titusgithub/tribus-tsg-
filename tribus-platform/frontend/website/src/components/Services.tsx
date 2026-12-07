import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredServices } from '../data/services'
import ServiceCard from './ServiceCard'

export default function Services() {
    return (
        <section id="services" className="bg-[#f3f5f8] py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                            Technology & security
                        </p>
                        <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                            Practical systems. Connected expertise.
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            Explore the technical services that support security,
                            infrastructure and organisational connectivity.
                        </p>
                    </div>
                    <Link
                        to="/services"
                        className="group inline-flex w-fit items-center gap-2 border-b border-amber-500 pb-2 text-sm font-bold text-slate-950 transition hover:text-amber-700"
                    >
                        View all services
                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {featuredServices.map((service) => (
                        <ServiceCard key={service.slug} service={service} />
                    ))}
                </div>
            </div>
        </section>
    )
}
