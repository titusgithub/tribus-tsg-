import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Camera, Images } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { services } from '../data/services'

const galleryImagePath = (filename: string) =>
    `${import.meta.env.BASE_URL}images/gallary/Security%20Guarding/${filename}`

const securityGuardingPhotos = [
    {
        filename: 'IMG_1917.JPG',
        imageAlt: 'Two security officers standing inside a shopping centre',
    },
    {
        filename: 'IMG_1946.JPG',
        imageAlt: 'A security officer on duty at a shopping centre entrance',
    },
    {
        filename: 'IMG_1959.JPG',
        imageAlt: 'A security officer assisting with X-ray baggage screening',
    },
    {
        filename: 'IMG_1970.JPG',
        imageAlt: 'A security officer monitoring an X-ray baggage scanner',
    },
    {
        filename: 'IMG_2014.JPG',
        imageAlt: 'A security officer monitoring a desk while using a radio',
    },
    {
        filename: 'IMG_2025.JPG',
        imageAlt: 'A security officer on patrol at a pedestrian entrance',
    },
]

const galleryEntries = services.flatMap((service) =>
    service.slug === 'security-guarding'
        ? securityGuardingPhotos.map((photo) => ({
              service,
              image: galleryImagePath(photo.filename),
              imageAlt: photo.imageAlt,
          }))
        : [
              {
                  service,
                  image: service.image,
                  imageAlt: service.imageAlt,
              },
          ],
)

const galleryFilters = [
    {
        slug: 'all',
        label: 'All work',
        count: galleryEntries.length,
    },
    ...services.map((service) => ({
        slug: service.slug,
        label: service.title,
        count: galleryEntries.filter(
            (entry) => entry.service.slug === service.slug,
        ).length,
    })),
]

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState('all')

    const visibleEntries =
        activeFilter === 'all'
            ? galleryEntries
            : galleryEntries.filter(
                  (entry) => entry.service.slug === activeFilter,
              )

    return (
        <>
            <PageMeta
                title="Gallery | Tribus TSG"
                description="Discover the people, projects and capabilities behind Tribus TSG's security, ICT, consulting, training and specialist services."
                path="/gallery"
            />

            <main id="main-content" className="bg-white text-slate-900">
                <section className="relative isolate overflow-hidden bg-brand-navy text-white">
                    <div className="absolute inset-0 -z-10">
                        <img
                            src={galleryImagePath(securityGuardingPhotos[0].filename)}
                            alt=""
                            aria-hidden="true"
                            fetchPriority="high"
                            className="h-full w-full object-cover opacity-25"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/90 to-brand-navy/55" />
                        <div className="absolute inset-0 bg-linear-to-t from-brand-navy via-transparent to-brand-navy/30" />
                    </div>

                    <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-36">
                        <div className="max-w-3xl">
                            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                <span className="h-px w-8 bg-brand-gold" />
                                Tribus TSG / Gallery
                            </p>
                            <h1 className="mt-6 font-heading text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                                People, expertise
                                <span className="block text-brand-gold">
                                    and impact.
                                </span>
                            </h1>
                            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                                A closer look at the people and capabilities
                                behind our security, technology and specialist
                                services.
                            </p>
                            <Link
                                to="#gallery-collection"
                                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                            >
                                Explore the gallery
                                <ArrowRight size={17} />
                            </Link>
                        </div>

                        <figure className="relative mx-auto w-full max-w-xl">
                            <div className="absolute -inset-2 rotate-2 rounded-3xl bg-brand-gold/20" />
                            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-brand-slate shadow-2xl">
                                <img
                                    src={galleryImagePath(
                                        securityGuardingPhotos[0].filename,
                                    )}
                                    alt={securityGuardingPhotos[0].imageAlt}
                                    className="aspect-[4/3] w-full object-cover"
                                    decoding="async"
                                />
                                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/85 to-transparent px-6 pb-5 pt-14">
                                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                                        On-site security
                                    </span>
                                </figcaption>
                            </div>
                            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/15 bg-brand-navy p-5 shadow-xl sm:block">
                                <div className="flex items-center gap-4">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold">
                                        <Images size={20} />
                                    </span>
                                    <span>
                                        <span className="block font-heading text-2xl font-bold text-white">
                                            {String(galleryEntries.length).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>
                                        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                                            Gallery images
                                        </span>
                                    </span>
                                </div>
                            </div>
                        </figure>
                    </div>
                </section>

                <section
                    id="gallery-collection"
                    className="scroll-mt-24 bg-brand-light px-5 py-16 sm:px-8 lg:px-8 lg:py-24"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
                            <div>
                                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                    <Camera size={15} />
                                    Explore our work
                                </p>
                                <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                                    Our service portfolio
                                </h2>
                            </div>
                            <p className="max-w-lg text-sm leading-7 text-slate-600">
                                Browse by service to see the people and
                                capabilities behind each area of our work.
                            </p>
                        </div>

                        <div
                            role="group"
                            className="mt-8 flex gap-2 overflow-x-auto pb-3"
                            aria-label="Filter gallery by service"
                        >
                            {galleryFilters.map((filter) => {
                                const isActive = activeFilter === filter.slug

                                return (
                                    <button
                                        key={filter.slug}
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() =>
                                            setActiveFilter(filter.slug)
                                        }
                                        className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                                            isActive
                                                ? 'border-brand-navy bg-brand-navy text-white'
                                                : 'border-slate-200 bg-white text-slate-600 hover:border-amber-500 hover:text-brand-navy'
                                        }`}
                                    >
                                        {filter.label}
                                        <span
                                            className={`rounded-full px-2 py-0.5 text-[10px] ${
                                                isActive
                                                    ? 'bg-white/15 text-white'
                                                    : 'bg-slate-100 text-slate-500'
                                            }`}
                                        >
                                            {filter.count}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>

                        <p
                            className="mt-4 text-xs text-slate-500"
                            aria-live="polite"
                        >
                            Showing {visibleEntries.length}{' '}
                            {visibleEntries.length === 1 ? 'image' : 'images'}
                        </p>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {visibleEntries.map(
                                ({ service, image, imageAlt }, index) => {
                                    const Icon = service.icon

                                    return (
                                        <Link
                                            key={`${service.slug}-${image}`}
                                            to={`/services/${service.slug}`}
                                            aria-label={`Learn more about ${service.title}`}
                                            className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-brand-navy shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(16,28,50,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
                                        >
                                            <img
                                                src={image}
                                                alt={imageAlt}
                                                loading={
                                                    index < 3 ? 'eager' : 'lazy'
                                                }
                                                decoding="async"
                                                className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-slate-950/15 to-transparent transition group-hover:from-slate-950/75" />

                                            <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5">
                                                <span className="rounded-full border border-white/20 bg-slate-950/35 px-3 py-2 text-[10px] font-semibold leading-4 text-white backdrop-blur-md">
                                                    {service.subtitle}
                                                </span>
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-slate-950/25 text-white backdrop-blur-md transition group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                                                    <ArrowUpRight size={17} />
                                                </span>
                                            </div>

                                            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                                                <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                                                    <Icon size={16} />
                                                    {service.number} / Tribus TSG
                                                </span>
                                                <h3 className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">
                                                    {service.title}
                                                </h3>
                                                <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75 transition group-hover:text-white">
                                                    Explore service
                                                    <ArrowRight size={14} />
                                                </span>
                                            </div>
                                        </Link>
                                    )
                                },
                            )}
                        </div>
                    </div>
                </section>

                <section className="bg-white px-5 py-16 sm:px-8 lg:px-8 lg:py-20">
                    <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl bg-brand-navy p-7 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                <Camera size={15} />
                                Start a conversation
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                                Have a project in mind?
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                Tell us what you need and our team can help
                                identify the right service for your
                                organisation.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                        >
                            Talk to our team
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
