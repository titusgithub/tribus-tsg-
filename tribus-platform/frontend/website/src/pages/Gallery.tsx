
import { useEffect, useState } from 'react'
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Images,
    X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { services } from '../data/services'

const galleryImagePath = (filename: string) =>
    `${import.meta.env.BASE_URL}images/gallary/Security%20Guarding/${filename}`

const securityGuardingPhotos = [
    {
        filename: 'IMG_1917.JPG',
        imageAlt: 'Two security officers standing inside a shopping centre',
        position: 'center',
    },
    {
        filename: 'IMG_1946.JPG',
        imageAlt: 'A security officer on duty at a shopping centre entrance',
        position: 'center',
    },
    {
        filename: 'IMG_1959.JPG',
        imageAlt: 'A security officer assisting with X-ray baggage screening',
        position: 'center',
    },
    {
        filename: 'IMG_1970.JPG',
        imageAlt: 'A security officer monitoring an X-ray baggage scanner',
        position: 'center',
    },
    {
        filename: 'IMG_2014.JPG',
        imageAlt: 'A security officer monitoring a desk while using a radio',
        position: 'center',
    },
    {
        filename: 'IMG_2025.JPG',
        imageAlt: 'A security officer on patrol at a pedestrian entrance',
        position: 'center',
    },
]

type GalleryEntry = {
    service: (typeof services)[number]
    image: string
    imageAlt: string
    position: string
}

const galleryEntries: GalleryEntry[] = services.flatMap((service) =>
    service.slug === 'security-guarding'
        ? securityGuardingPhotos.map((photo) => ({
              service,
              image: galleryImagePath(photo.filename),
              imageAlt: photo.imageAlt,
              position: photo.position,
          }))
        : [
              {
                  service,
                  image: service.image,
                  imageAlt: service.imageAlt,
                  position: 'center',
              },
          ],
)

// Put one representative photograph from every department first.
// Additional Security Guarding photographs follow afterwards.
const allWorkEntries: GalleryEntry[] = [
    ...services
        .map((service) =>
            galleryEntries.find(
                (entry) => entry.service.slug === service.slug,
            ),
        )
        .filter((entry): entry is GalleryEntry => entry !== undefined),

    ...galleryEntries.filter(
        (entry) => entry.service.slug === 'security-guarding'
            && entry.image !== galleryEntries.find(
                (item) => item.service.slug === 'security-guarding',
            )?.image,
    ),
]

const galleryFilters = [
    {
        slug: 'all',
        label: 'All work',
        count: allWorkEntries.length,
    },
    ...services.map((service) => ({
        slug: service.slug,
        label: service.title,
        count: galleryEntries.filter(
            (entry) => entry.service.slug === service.slug,
        ).length,
    })),
]

function getGalleryLayout(index: number) {
    const layouts = [
        'lg:col-span-8 lg:row-span-4',
        'lg:col-span-4 lg:row-span-2',
        'lg:col-span-4 lg:row-span-2',
        'lg:col-span-4 lg:row-span-3',
        'lg:col-span-4 lg:row-span-3',
        'lg:col-span-4 lg:row-span-3',
    ]

    return layouts[index % layouts.length]
}

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState('all')
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    const visibleEntries =
        activeFilter === 'all'
            ? allWorkEntries
            : galleryEntries.filter(
                  (entry) => entry.service.slug === activeFilter,
              )

    const selectedEntry =
        selectedIndex === null
            ? null
            : visibleEntries[selectedIndex] ?? null

    const moveImage = (direction: number) => {
        setSelectedIndex((current) => {
            if (current === null || visibleEntries.length < 2) {
                return current
            }

            return (
                current + direction + visibleEntries.length
            ) % visibleEntries.length
        })
    }

    useEffect(() => {
        if (selectedIndex === null) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setSelectedIndex(null)
            }

            if (event.key === 'ArrowRight') {
                setSelectedIndex((current) =>
                    current === null
                        ? null
                        : (current + 1) % visibleEntries.length,
                )
            }

            if (event.key === 'ArrowLeft') {
                setSelectedIndex((current) =>
                    current === null
                        ? null
                        : (current - 1 + visibleEntries.length)
                            % visibleEntries.length,
                )
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [selectedIndex, visibleEntries.length])

    return (
        <>
            <PageMeta
                title="Gallery | Tribus TSG"
                description="Explore the people, projects and capabilities of Tribus TSG across security, technology, training and consultancy."
                path="/gallery"
            />

            <main id="main-content" className="bg-[#F6F5F1] text-brand-navy">

                {/* HERO */}
                <section className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-brand-navy text-white sm:min-h-[680px]">
                    {galleryEntries[0] && (
                        <img
                            src={galleryEntries[0].image}
                            alt={galleryEntries[0].imageAlt}
                            fetchPriority="high"
                            decoding="async"
                            className="absolute inset-0 -z-20 h-full w-full object-cover"
                        />
                    )}

                    <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#081323]/95 via-[#081323]/75 to-[#081323]/20" />
                    <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#081323]/80 via-transparent to-[#081323]/20" />

                    <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[42%] border-l border-white/10 lg:block" />
                    <div className="pointer-events-none absolute right-[14%] top-0 hidden h-full w-px bg-white/10 lg:block" />

                    <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:pb-24">
                        <div className="max-w-4xl">
                            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-gold">
                                <span className="h-px w-9 bg-brand-gold" />
                                Tribus TSG / Visual portfolio
                            </p>

                            <h1 className="mt-8 max-w-4xl font-heading text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-8xl">
                                Our work.
                                <span className="mt-2 block text-white/65">
                                    In focus.
                                </span>
                            </h1>

                            <div className="mt-8 flex flex-col gap-8 border-t border-white/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
                                <p className="max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                                    Discover the people, projects and capabilities behind every department of Tribus TSG.
                                </p>

                                <a
                                    href="#gallery-collection"
                                    className="inline-flex w-fit shrink-0 items-center gap-4 border-b border-brand-gold pb-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:text-brand-gold"
                                >
                                    Explore our work
                                    <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55 lg:flex">
                        <span>01</span>
                        <span className="h-px w-12 bg-white/40" />
                        <span>Our capabilities</span>
                    </div>
                </section>

                {/* INTRODUCTION AND DEPARTMENT FILTERS */}
                <section
                    id="gallery-collection"
                    className="scroll-mt-20 px-5 pb-8 pt-16 sm:px-8 sm:pt-20 lg:pt-24"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-700">
                                    The portfolio
                                </p>

                                <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-[-0.035em] text-brand-navy sm:text-4xl lg:text-5xl">
                                    One organisation.
                                    <span className="block text-slate-400">
                                        Multiple capabilities.
                                    </span>
                                </h2>
                            </div>

                            <div className="flex items-end justify-between gap-5 border-t border-slate-300 pt-5 lg:justify-end lg:border-t-0 lg:pt-0">
                                <p className="max-w-sm text-xs leading-6 text-slate-600 sm:text-sm">
                                    Explore our work across every department, from security operations and technology to training and consultancy.
                                </p>

                                <div className="shrink-0 text-right">
                                    <span className="block font-heading text-3xl font-semibold tracking-tight text-brand-navy">
                                        {String(visibleEntries.length).padStart(2, '0')}
                                    </span>
                                    <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-500">
                                        Images
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 border-y border-slate-300">
                            <div
                                className="flex gap-7 overflow-x-auto"
                                role="group"
                                aria-label="Filter gallery by department"
                            >
                                {galleryFilters.map((filter) => {
                                    const isActive =
                                        activeFilter === filter.slug

                                    return (
                                        <button
                                            key={filter.slug}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => {
                                                setActiveFilter(filter.slug)
                                                setSelectedIndex(null)
                                            }}
                                            className={`relative flex shrink-0 items-center gap-2 py-5 text-[10px] font-bold uppercase tracking-[0.13em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                                                isActive
                                                    ? 'text-brand-navy'
                                                    : 'text-slate-500 hover:text-brand-navy'
                                            }`}
                                        >
                                            {filter.label}

                                            <span className="text-[9px] font-medium text-slate-400">
                                                {String(filter.count).padStart(2, '0')}
                                            </span>

                                            {isActive && (
                                                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-brand-gold" />
                                            )}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ALL DEPARTMENTS GALLERY */}
                <section className="px-5 pb-20 pt-5 sm:px-8 sm:pb-24">
                    <div className="mx-auto max-w-7xl">
                        {visibleEntries.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[105px] lg:grid-cols-12 lg:gap-5">
                                {visibleEntries.map(
                                    (
                                        {
                                            service,
                                            image,
                                            imageAlt,
                                            position,
                                        },
                                        index,
                                    ) => {
                                        const Icon = service.icon
                                        const featured = index === 0

                                        return (
                                            <button
                                                key={`${service.slug}-${image}`}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedIndex(index)
                                                }
                                                aria-label={`View ${service.title}: ${imageAlt}`}
                                                className={`group relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden border border-slate-200/70 bg-white text-left transition duration-500 hover:border-brand-gold/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 sm:min-h-[320px] lg:min-h-0 ${getGalleryLayout(index)}`}
                                            >
                                                <div className="absolute inset-0 -z-20 overflow-hidden bg-slate-200">
                                                    <img
                                                        src={image}
                                                        alt={imageAlt}
                                                        loading={index < services.length ? 'eager' : 'lazy'}
                                                        decoding="async"
                                                        style={{
                                                            objectPosition: position,
                                                        }}
                                                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                                                    />
                                                </div>

                                                <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#081323]/90 via-[#081323]/15 to-transparent transition-colors duration-500 group-hover:from-[#081323]/80" />

                                                <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                                                    <span className="border border-white/35 bg-[#081323]/40 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                                                        {service.title}
                                                    </span>

                                                    <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/45 text-white transition-all duration-300 group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                                                        <ArrowUpRight size={17} />
                                                    </span>
                                                </div>

                                                <div className="p-5 sm:p-6 lg:p-7">
                                                    <div className="mb-3 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-brand-gold">
                                                        <Icon size={14} />
                                                        <span>{service.number}</span>
                                                        <span className="h-px w-6 bg-brand-gold/60" />
                                                        <span>Tribus TSG</span>
                                                    </div>

                                                    <h3
                                                        className={`max-w-xl font-heading font-semibold leading-tight tracking-tight text-white ${
                                                            featured
                                                                ? 'text-3xl sm:text-4xl lg:text-5xl'
                                                                : 'text-2xl sm:text-3xl'
                                                        }`}
                                                    >
                                                        {service.title}
                                                    </h3>

                                                    <p className="mt-3 max-w-lg text-xs leading-6 text-white/75">
                                                        {imageAlt}
                                                    </p>

                                                    <div className="mt-5 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/90">
                                                        View photograph
                                                        <span className="h-px w-8 bg-brand-gold transition-all duration-300 group-hover:w-14" />
                                                    </div>
                                                </div>
                                            </button>
                                        )
                                    },
                                )}
                            </div>
                        ) : (
                            <div className="border-y border-slate-300 py-20 text-center">
                                <Images
                                    size={30}
                                    className="mx-auto text-slate-400"
                                />

                                <p className="mt-5 font-heading text-xl font-semibold text-brand-navy">
                                    More work coming into focus.
                                </p>

                                <p className="mt-2 text-sm text-slate-500">
                                    Photographs for this department will be added as projects are documented.
                                </p>
                            </div>
                        )}

                        <div className="mt-8 flex items-center justify-between border-t border-slate-300 pt-5">
                            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-slate-500">
                                Tribus TSG / All departments
                            </p>

                            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-slate-500">
                                {visibleEntries.length} {visibleEntries.length === 1 ? 'image' : 'images'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="bg-brand-navy px-5 py-16 text-white sm:px-8 sm:py-20">
                    <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div className="max-w-3xl">
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                                The next project
                            </p>

                            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl">
                                Every great outcome
                                <span className="text-brand-gold">
                                    {' '}starts with a conversation.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
                                Tell us what your organisation needs. Let's explore how our expertise can support your next step.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex w-fit items-center gap-5 border border-brand-gold px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-gold transition hover:bg-brand-gold hover:text-brand-navy"
                        >
                            Talk to our team
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>

            {/* FULL-SCREEN IMAGE VIEWER */}
            {selectedEntry && (
                <div className="fixed inset-0 z-[60] flex flex-col bg-[#070D18]/[0.98] px-4 py-5 text-white backdrop-blur-xl sm:px-8 sm:py-7">
                    <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-5">
                        <div className="min-w-0">
                            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                Tribus TSG / {selectedEntry.service.title}
                            </p>

                            <h2
                                id="gallery-preview-title"
                                className="mt-2 truncate font-heading text-sm font-semibold sm:text-base"
                            >
                                {selectedEntry.imageAlt}
                            </h2>
                        </div>

                        <button
                            type="button"
                            aria-label="Close image preview"
                            onClick={() => setSelectedIndex(null)}
                            className="grid h-11 w-11 shrink-0 place-items-center border border-white/20 text-white transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-brand-gold"
                        >
                            <X size={19} />
                        </button>
                    </div>

                    <div className="relative mx-auto my-5 flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center">
                        <div
                            className="flex h-full w-full items-center justify-center"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="gallery-preview-title"
                        >
                            <img
                                src={selectedEntry.image}
                                alt={selectedEntry.imageAlt}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>

                        {visibleEntries.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Previous image"
                                    onClick={() => moveImage(-1)}
                                    className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/25 bg-black/30 text-white backdrop-blur transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:left-3"
                                >
                                    <ArrowLeft size={19} />
                                </button>

                                <button
                                    type="button"
                                    aria-label="Next image"
                                    onClick={() => moveImage(1)}
                                    className="absolute right-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/25 bg-black/30 text-white backdrop-blur transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:right-3"
                                >
                                    <ArrowRight size={19} />
                                </button>
                            </>
                        )}
                    </div>

                    <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-t border-white/15 pt-4">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                            {String((selectedIndex ?? 0) + 1).padStart(2, '0')}
                            {' / '}
                            {String(visibleEntries.length).padStart(2, '0')}
                        </span>

                        <Link
                            to={`/services/${selectedEntry.service.slug}`}
                            onClick={() => setSelectedIndex(null)}
                            className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-brand-gold transition hover:text-amber-200"
                        >
                            Explore this department
                            <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>
            )}
        </>
    )
}
