import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function ServiceDetail() {
    const { slug } = useParams()
    const service = services.find((item) => item.slug === slug)

    if (!service) {
        return (
            <>
                <PageMeta
                    title="Service not found | Tribus TSG"
                    description="The requested service page could not be found."
                    path="/services"
                    noindex
                />
                <main
                    id="main-content"
                    className="flex min-h-[65vh] flex-col items-center justify-center bg-[#f3f5f8] px-5 pt-24 text-center"
                >
                    <h1 className="font-heading text-4xl font-bold text-brand-navy">
                        Service not found
                    </h1>
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                        The service page may have moved or the address may be
                        incorrect.
                    </p>
                    <Link
                        to="/services"
                        className="mt-7 inline-flex items-center gap-2 bg-brand-navy px-5 py-3 text-sm font-bold text-white"
                    >
                        <ArrowLeft size={16} />
                        Browse services
                    </Link>
                </main>
            </>
        )
    }

    const relatedServices = services
        .filter((item) => item.slug !== service.slug)
        .slice(0, 3)

    return (
        <>
            <PageMeta
                title={`${service.title} | Tribus TSG`}
                description={service.description}
                path={`/services/${service.slug}`}
            />
            <main id="main-content" className="bg-white text-slate-900">
                <PageHero
                    eyebrow={`Service ${service.number}`}
                    title={service.title}
                    description={service.description}
                    image={service.image}
                    imageAlt={service.imageAlt}
                    imageLabel={
                        service.imageCaption
                            ? `${service.subtitle} · ${service.imageCaption}`
                            : service.subtitle
                    }
                >
                    <Link
                        to="/services"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-4 text-sm font-semibold text-white transition hover:border-brand-gold hover:bg-white/10"
                    >
                        <ArrowLeft size={16} />
                        All services
                    </Link>
                    <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-5 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                    >
                        Enquire about this service
                        <ArrowUpRight size={16} />
                    </Link>
                </PageHero>

                <section className="px-5 py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Service overview
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-slate-950">
                                {service.subtitle}
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-slate-600">
                                {service.benefit}
                            </p>
                            <Link
                                to={`/contact?service=${encodeURIComponent(service.title)}`}
                                className="mt-7 inline-flex items-center gap-3 bg-brand-navy px-5 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
                            >
                                Enquire about this service
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-[#f8f9fb] p-6 shadow-sm sm:p-8">
                            <h2 className="font-heading text-xl font-bold text-slate-950">
                                Areas of focus
                            </h2>
                            <ul className="mt-5 divide-y divide-slate-200">
                                {service.details.map((detail) => (
                                    <li
                                        key={detail}
                                        className="flex items-start gap-3 py-4 text-sm leading-6 text-slate-700"
                                    >
                                        <Check
                                            size={17}
                                            className="mt-0.5 shrink-0 text-amber-700"
                                        />
                                        {detail}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="bg-[#f3f5f8] px-5 py-16 lg:px-8 lg:py-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-9 flex items-end justify-between gap-5">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                    Explore more
                                </p>
                                <h2 className="mt-3 font-heading text-2xl font-bold text-slate-950 sm:text-3xl">
                                    Related services
                                </h2>
                            </div>
                            <Link
                                to="/services"
                                className="hidden items-center gap-2 text-sm font-bold text-brand-navy hover:text-amber-700 sm:inline-flex"
                            >
                                All services
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {relatedServices.map((related) => (
                                <ServiceCard key={related.slug} service={related} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
