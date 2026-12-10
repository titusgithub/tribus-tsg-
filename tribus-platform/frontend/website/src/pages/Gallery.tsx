import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PageMeta from '../components/PageMeta'
import { services } from '../data/services'

export default function Gallery() {
    return (
        <>
            <PageMeta
                title="Gallery | Tribus TSG"
                description="Browse the Tribus TSG gallery of security, ICT, consulting, specialist training, branding and manufacturing services."
                path="/gallery"
            />
            <main id="main-content" className="bg-white">
                <PageHero
                    eyebrow="Our work"
                    title="A closer look at our services."
                    description="Explore the capabilities behind the Tribus TSG portfolio, from security systems and ICT infrastructure to training, branding and specialist gear."
                    image={services[0].image}
                    imageAlt={services[0].imageAlt}
                    imageLabel="Explore all six service areas"
                >
                    <a
                        href="#service-gallery"
                        className="inline-flex items-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                    >
                        Browse the gallery
                        <ArrowRight size={17} />
                    </a>
                </PageHero>

                <section
                    id="service-gallery"
                    className="bg-brand-light px-5 py-16 lg:px-8 lg:py-24"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Service gallery
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                                See what we do
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Browse each service area and follow through for more
                                details about its capabilities.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {services.map((service) => {
                                const Icon = service.icon

                                return (
                                    <Link
                                        key={service.slug}
                                        to={`/services/${service.slug}`}
                                        aria-label={`View ${service.title} services`}
                                        className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-brand-navy shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(16,28,50,0.2)]"
                                    >
                                        <img
                                            src={service.image}
                                            alt={service.imageAlt}
                                            loading="lazy"
                                            decoding="async"
                                            className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                                        <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-slate-950/35 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-white backdrop-blur-md">
                                            {service.number} / 06
                                        </span>
                                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                                            <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                                                <Icon size={16} />
                                                {service.subtitle}
                                            </span>
                                            <h3 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
                                                {service.title}
                                            </h3>
                                            <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90 transition group-hover:text-brand-gold">
                                                View service
                                                <ArrowUpRight
                                                    size={15}
                                                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
