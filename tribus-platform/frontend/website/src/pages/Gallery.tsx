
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
        imageAlt: 'Security officers working inside a shopping centre',
    },
    {
        filename: 'IMG_1946.JPG',
        imageAlt: 'Security officer on duty at a shopping centre entrance',
    },
    {
        filename: 'IMG_1959.JPG',
        imageAlt: 'Security officer assisting with baggage screening',
    },
    {
        filename: 'IMG_1970.JPG',
        imageAlt: 'Security officer monitoring an X-ray baggage scanner',
    },
    {
        filename: 'IMG_2014.JPG',
        imageAlt: 'Security officer monitoring operations',
    },
    {
        filename: 'IMG_2025.JPG',
        imageAlt: 'Security officer on patrol at a pedestrian entrance',
    },
]

type GalleryEntry = {
    service: (typeof services)[number]
    image: string
    imageAlt: string
    kind: 'department' | 'project'
}

const departmentEntries: GalleryEntry[] = services.map((service) => ({
    service,
    image: service.image,
    imageAlt: service.imageAlt,
    kind: 'department',
}))

const securityService = services.find(
    (service) => service.slug === 'facilities-management-hr-services',
)

const securityGalleryEntries: GalleryEntry[] = securityService
    ? securityGuardingPhotos.map((photo) => ({
          service: securityService,
          image: galleryImagePath(photo.filename),
          imageAlt: photo.imageAlt,
          kind: 'project',
      }))
    : []

// The four department representatives always appear first.
const allWorkEntries: GalleryEntry[] = [
    ...departmentEntries,
    ...securityGalleryEntries,
]

const galleryFilters = [
    {
        slug: 'all',
        label: 'All our work',
        count: allWorkEntries.length,
    },
    ...services.map((service) => ({
        slug: service.slug,
        label: service.title,
        count: allWorkEntries.filter(
            (entry) => entry.service.slug === service.slug,
        ).length,
    })),
]

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState('all')
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    const visibleEntries =
        activeFilter === 'all'
            ? allWorkEntries
            : allWorkEntries.filter(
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
                        : (current - 1 + visibleEntries.length) %
                          visibleEntries.length,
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
                description="Explore the four divisions of Tribus TSG through selected images of our people, projects and specialist capabilities."
                path="/gallery"
            />

            <main
                id="main-content"
                className="min-w-0 overflow-hidden bg-[#F7F7F5] text-brand-navy"
            >
                {/* HERO */}
                <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#091729] text-white">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(199,151,65,0.14),transparent_32%)]" />

                    <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-12 pt-[calc(76px+2rem)] sm:px-8 sm:pb-14 sm:pt-[calc(76px+2.5rem)] md:grid-cols-2 md:gap-10 md:py-0 md:pt-[calc(76px+2.5rem)] lg:gap-16 lg:px-10 lg:pt-[calc(76px+3rem)]">
                        <div className="relative z-10 min-w-0">
                            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                <span className="h-px w-8 bg-brand-gold" />
                                Tribus TSG / Our portfolio
                            </div>

                            <h1 className="mt-6 max-w-xl font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl xl:text-7xl">
                                A closer look at
                                <span className="mt-2 block text-white/55">
                                    what we do.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                                Discover the people, projects and specialist
                                capabilities across our four integrated
                                divisions, bringing together safety, security
                                and organisational resilience.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center gap-5">
                                <a
                                    href="#gallery-collection"
                                    className="inline-flex min-h-12 items-center gap-3 bg-brand-gold px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#091729] transition hover:bg-white"
                                >
                                    Explore the gallery
                                    <ArrowRight size={16} />
                                </a>

                                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                                    People. Expertise. Delivery.
                                </span>
                            </div>
                        </div>

                        <div className="relative min-w-0 md:self-center">
                            <div className="absolute -right-4 -top-4 h-20 w-20 border-r border-t border-brand-gold/60" />

                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14263B]">
                                <img
                                    src={galleryImagePath('IMG_1917.JPG')}
                                    alt="Tribus security officers at work"
                                    fetchPriority="high"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-[#071323]/75 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5 sm:p-7">
                                    <div>
                                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                            In the field
                                        </p>

                                        <p className="mt-2 max-w-xs font-heading text-lg font-semibold text-white sm:text-xl">
                                            Professionalism in every detail.
                                        </p>
                                    </div>

                                    <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/35 text-white">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -left-4 h-16 w-16 border-b border-l border-brand-gold/60" />
                        </div>
                    </div>
                </section>

                {/* GALLERY INTRODUCTION */}
                <section
                    id="gallery-collection"
                    className="scroll-mt-24 px-5 pb-5 pt-14 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="grid gap-7 border-b border-slate-200 pb-9 lg:grid-cols-[1fr_0.65fr] lg:items-end">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-amber-700">
                                    The Tribus portfolio
                                </p>

                                <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]">
                                    All our work.
                                    <span className="block text-slate-400">
                                        Four divisions. One integrated approach.
                                    </span>
                                </h2>
                            </div>

                            <div className="flex items-end justify-between gap-5 lg:justify-end">
                                <p className="max-w-sm text-xs leading-6 text-slate-600 sm:text-sm sm:leading-7">
                                    Each division is represented by a
                                    dedicated image, followed by additional
                                    project and field photographs.
                                </p>

                                <div className="shrink-0 border-l border-slate-300 pl-4">
                                    <span className="block font-heading text-3xl font-semibold leading-none tabular-nums text-brand-navy">
                                        {String(visibleEntries.length).padStart(2, '0')}
                                    </span>

                                    <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.15em] text-slate-500">
                                        Images
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* DEPARTMENT REPRESENTATION */}
                        <div className="mt-9">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                        Department highlights
                                    </p>
                                    <h3 className="mt-2 font-heading text-xl font-semibold text-brand-navy sm:text-2xl">
                                        Our four divisions
                                    </h3>
                                </div>

                                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
                                    One representative image per division
                                </span>
                            </div>

                            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {departmentEntries.map((entry, index) => {
                                    const Icon = entry.service.icon
                                    const visibleIndex =
                                        visibleEntries.findIndex(
                                            (item) =>
                                                item.kind === 'department' &&
                                                item.service.slug ===
                                                    entry.service.slug,
                                        )

                                    return (
                                        <button
                                            key={entry.service.slug}
                                            type="button"
                                            onClick={() => {
                                                setActiveFilter('all')
                                                setSelectedIndex(
                                                    visibleIndex >= 0
                                                        ? visibleIndex
                                                        : index,
                                                )
                                            }}
                                            className="group min-w-0 overflow-hidden bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
                                        >
                                            <div className="relative aspect-[5/4] overflow-hidden bg-slate-200">
                                                <img
                                                    src={entry.image}
                                                    alt={entry.imageAlt}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />

                                                <div className="absolute inset-0 bg-linear-to-t from-[#071323]/75 via-transparent to-transparent" />

                                                <span className="absolute left-3 top-3 bg-[#091729]/80 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-brand-gold backdrop-blur-sm">
                                                    Division {entry.service.number}
                                                </span>

                                                <span className="absolute bottom-3 right-3 grid size-9 place-items-center border border-white/50 text-white transition group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                                                    <ArrowUpRight size={16} />
                                                </span>
                                            </div>

                                            <div className="p-4 sm:p-5">
                                                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-amber-700">
                                                    <Icon size={14} />
                                                    Department highlight
                                                </div>

                                                <h4 className="mt-3 font-heading text-base font-semibold leading-snug text-brand-navy">
                                                    {entry.service.title}
                                                </h4>

                                                <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-500">
                                                    {entry.imageAlt}
                                                </p>

                                                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-600 transition group-hover:text-amber-700">
                                                    View image
                                                    <ArrowUpRight size={13} />
                                                </div>
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* FILTERS */}
                        <div className="mt-12 border-t border-slate-200 pt-7">
                            <div className="flex flex-wrap items-end justify-between gap-3">
                                <div>
                                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                        Explore by division
                                    </p>
                                    <h3 className="mt-2 font-heading text-xl font-semibold text-brand-navy sm:text-2xl">
                                        Browse our work
                                    </h3>
                                </div>
                            </div>

                            <div className="-mx-5 mt-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                                <div
                                    className="flex min-w-max items-center gap-2 sm:flex-wrap"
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
                                                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-[9px] font-bold uppercase tracking-[0.12em] transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:text-[10px] ${
                                                    isActive
                                                        ? 'border-brand-navy bg-brand-navy text-white'
                                                        : 'border-slate-200 bg-white text-slate-600 hover:border-brand-gold hover:text-brand-navy'
                                                }`}
                                            >
                                                {filter.label}

                                                <span
                                                    className={`text-[9px] ${
                                                        isActive
                                                            ? 'text-brand-gold'
                                                            : 'text-slate-400'
                                                    }`}
                                                >
                                                    {String(filter.count).padStart(2, '0')}
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ADDITIONAL WORK */}
                <section className="px-5 pb-16 pt-7 sm:px-8 sm:pb-20 lg:px-10">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                    Project and field photography
                                </p>
                                <h3 className="mt-2 font-heading text-xl font-semibold text-brand-navy sm:text-2xl">
                                    {activeFilter === 'all'
                                        ? 'More from our work'
                                        : services.find(
                                              (service) =>
                                                  service.slug === activeFilter,
                                          )?.title ?? 'Department work'}
                                </h3>
                            </div>

                            <p className="text-[10px] text-slate-500">
                                {visibleEntries.length} images in this view
                            </p>
                        </div>

                        {visibleEntries.filter(
                            (entry) => entry.kind === 'project',
                        ).length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                                {visibleEntries.map((entry, index) => {
                                    if (entry.kind !== 'project') return null

                                    const Icon = entry.service.icon

                                    return (
                                        <button
                                            key={`${entry.service.slug}-${entry.image}`}
                                            type="button"
                                            onClick={() =>
                                                setSelectedIndex(index)
                                            }
                                            aria-label={`View ${entry.service.title}: ${entry.imageAlt}`}
                                            className="group flex min-w-0 flex-col overflow-hidden rounded-xl bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
                                        >
                                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                                                <img
                                                    src={entry.image}
                                                    alt={entry.imageAlt}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />

                                                <div className="absolute inset-0 bg-linear-to-t from-[#071323]/75 via-transparent to-[#071323]/10" />

                                                <span className="absolute left-4 top-4 inline-flex items-center rounded-sm border border-white/30 bg-[#091729]/65 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                                                    Field photography
                                                </span>

                                                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/50 bg-black/15 text-white transition group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                                                    <ArrowUpRight size={16} />
                                                </span>
                                            </div>

                                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.17em] text-amber-700">
                                                    <Icon size={14} />
                                                    <span>{entry.service.number}</span>
                                                    <span className="h-px w-6 bg-amber-500" />
                                                    <span>Tribus TSG</span>
                                                </div>

                                                <h4 className="mt-3 font-heading text-lg font-semibold leading-snug text-brand-navy">
                                                    {entry.service.title}
                                                </h4>

                                                <p className="mt-2 flex-1 text-xs leading-6 text-slate-600">
                                                    {entry.imageAlt}
                                                </p>

                                                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-700 transition-colors group-hover:text-amber-700">
                                                    View photograph
                                                    <span className="h-px w-7 bg-amber-500 transition-all group-hover:w-12" />
                                                </div>
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        ) : (
                            <div className="border-y border-slate-200 py-16 text-center">
                                <Images
                                    size={32}
                                    className="mx-auto text-slate-400"
                                />

                                <p className="mt-5 font-heading text-xl font-semibold text-brand-navy">
                                    {activeFilter === 'all'
                                        ? 'Your four department highlights are ready.'
                                        : 'More project photographs coming soon.'}
                                </p>

                                <p className="mt-2 text-sm text-slate-500">
                                    {activeFilter === 'all'
                                        ? 'Explore the department highlights above to see the four divisions represented.'
                                        : 'Additional photographs for this division can be added as projects are documented.'}
                                </p>
                            </div>
                        )}

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                Tribus TSG / Visual portfolio
                            </p>

                            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                Showing {visibleEntries.length}{' '}
                                {visibleEntries.length === 1
                                    ? 'image'
                                    : 'images'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="relative overflow-hidden bg-[#091729] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-10 lg:py-20">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/7" />
                    <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-brand-gold/15" />

                    <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div className="max-w-3xl">
                            <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-brand-gold">
                                Start a conversation
                            </p>

                            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                                What can we help
                                <span className="text-brand-gold">
                                    {' '}you achieve?
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
                                Tell us about your organisation's needs and
                                discover how our integrated capabilities can
                                help protect what matters most.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex min-h-12 w-fit items-center justify-center gap-5 border border-brand-gold px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-gold transition duration-300 hover:bg-brand-gold hover:text-brand-navy"
                        >
                            Talk to our team
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>

            {/* FULL-SCREEN IMAGE VIEWER */}
            {selectedEntry && (
                <div
                    className="fixed inset-0 z-60 flex flex-col bg-[#070D18]/98 px-3 py-4 text-white backdrop-blur-xl sm:px-6 sm:py-6 lg:px-8"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="gallery-preview-title"
                >
                    <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
                        <div className="min-w-0">
                            <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-brand-gold sm:text-[9px]">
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
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-brand-gold sm:h-11 sm:w-11"
                        >
                            <X size={19} />
                        </button>
                    </div>

                    <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center sm:my-6">
                        <img
                            src={selectedEntry.image}
                            alt={selectedEntry.imageAlt}
                            className="max-h-full max-w-full object-contain"
                        />

                        {visibleEntries.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Previous image"
                                    onClick={() => moveImage(-1)}
                                    className="absolute left-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:left-3 sm:h-12 sm:w-12"
                                >
                                    <ArrowLeft size={19} />
                                </button>

                                <button
                                    type="button"
                                    aria-label="Next image"
                                    onClick={() => moveImage(1)}
                                    className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:right-3 sm:h-12 sm:w-12"
                                >
                                    <ArrowRight size={19} />
                                </button>
                            </>
                        )}
                    </div>

                    <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 border-t border-white/15 pt-4">
                        <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/55 sm:text-[10px]">
                            {String((selectedIndex ?? 0) + 1).padStart(2, '0')}
                            {' / '}
                            {String(visibleEntries.length).padStart(2, '0')}
                        </span>

                        <Link
                            to={`/services/${selectedEntry.service.slug}`}
                            onClick={() => setSelectedIndex(null)}
                            className="inline-flex items-center gap-2 text-right text-[8px] font-bold uppercase tracking-[0.12em] text-brand-gold transition hover:text-amber-200 sm:text-[9px]"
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
