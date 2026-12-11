import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Images, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { services } from '../data/services'

const galleryImagePath = (filename: string) =>
    `${import.meta.env.BASE_URL}images/gallary/Security%20Guarding/${filename}`

const securityGuardingPhotos = [
    { filename: 'IMG_1917.JPG', imageAlt: 'Two security officers standing inside a shopping centre' },
    { filename: 'IMG_1946.JPG', imageAlt: 'A security officer on duty at a shopping centre entrance' },
    { filename: 'IMG_1959.JPG', imageAlt: 'A security officer assisting with X-ray baggage screening' },
    { filename: 'IMG_1970.JPG', imageAlt: 'A security officer monitoring an X-ray baggage scanner' },
    { filename: 'IMG_2014.JPG', imageAlt: 'A security officer monitoring a desk while using a radio' },
    { filename: 'IMG_2025.JPG', imageAlt: 'A security officer on patrol at a pedestrian entrance' },
]

const galleryEntries = services.flatMap((service) =>
    service.slug === 'security-guarding'
        ? securityGuardingPhotos.map((photo) => ({
              service,
              image: galleryImagePath(photo.filename),
              imageAlt: photo.imageAlt,
          }))
        : [{
              service,
              image: service.image,
              imageAlt: service.imageAlt,
          }],
)

const galleryFilters = [
    { slug: 'all', label: 'All work', count: galleryEntries.length },
    ...services.map((service) => ({
        slug: service.slug,
        label: service.title,
        count: galleryEntries.filter((entry) => entry.service.slug === service.slug).length,
    })),
]

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState('all')
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    const visibleEntries = activeFilter === 'all'
        ? galleryEntries
        : galleryEntries.filter((entry) => entry.service.slug === activeFilter)
    const selectedEntry = selectedIndex === null ? null : visibleEntries[selectedIndex] ?? null

    useEffect(() => {
        if (selectedIndex === null) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') setSelectedIndex(null)
            if (event.key === 'ArrowRight') {
                setSelectedIndex((index) => index === null ? index : (index + 1) % visibleEntries.length)
            }
            if (event.key === 'ArrowLeft') {
                setSelectedIndex((index) => index === null ? index : (index - 1 + visibleEntries.length) % visibleEntries.length)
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
                description="Explore photos of Tribus TSG's people, projects and capabilities across security, ICT, training and specialist services."
                path="/gallery"
            />
            <main id="main-content" className="bg-brand-light text-slate-900">
                <header className="border-b border-slate-200 bg-white px-5 pb-10 pt-32 sm:px-8 sm:pb-12 sm:pt-36">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-end">
                        <div className="max-w-3xl">
                            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                <Camera size={15} />
                                Tribus TSG · Our work
                            </p>
                            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                                People, expertise and impact.
                            </h1>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                                A closer look at the people and capabilities behind our security, technology and specialist services.
                            </p>
                        </div>
                        <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-brand-light px-5 py-4">
                            <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-800"><Images size={20} /></span>
                            <span>
                                <strong className="block font-heading text-2xl font-bold text-slate-950">{String(galleryEntries.length).padStart(2, '0')}</strong>
                                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">Gallery images</span>
                            </span>
                        </div>
                    </div>
                </header>

                <section id="gallery-collection" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">Explore our work</p>
                                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Across our services</h2>
                            </div>
                            <p className="max-w-xl text-sm leading-6 text-slate-600">
                                Choose a service to explore its projects, people and capabilities.
                            </p>
                        </div>

                        <div className="mt-7 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter gallery by service">
                            {galleryFilters.map((filter) => {
                                const isActive = activeFilter === filter.slug
                                return (
                                    <button
                                        key={filter.slug}
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() => {
                                            setActiveFilter(filter.slug)
                                            setSelectedIndex(null)
                                        }}
                                        className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                                            isActive
                                                ? 'border-brand-navy bg-brand-navy text-white'
                                                : 'border-slate-200 bg-white text-slate-600 hover:border-amber-500 hover:text-brand-navy'
                                        }`}
                                    >
                                        {filter.label}
                                        <span className={`rounded-full px-2 py-0.5 text-[10px] ${isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                            {filter.count}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>

                        <p className="mt-3 text-xs text-slate-500" aria-live="polite">
                            Showing {visibleEntries.length} {visibleEntries.length === 1 ? 'image' : 'images'}
                        </p>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {visibleEntries.map(({ service, image, imageAlt }, index) => {
                                const Icon = service.icon
                                return (
                                    <button
                                        key={`${service.slug}-${image}`}
                                        type="button"
                                        onClick={() => setSelectedIndex(index)}
                                        aria-label={`View ${imageAlt}`}
                                        className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
                                    >
                                        <img
                                            src={image}
                                            alt={imageAlt}
                                            loading={index < 3 ? 'eager' : 'lazy'}
                                            decoding="async"
                                            className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-slate-950/10 transition group-hover:from-slate-950/75" />
                                        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 sm:p-5">
                                            <span className="rounded-full border border-white/25 bg-slate-950/35 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md">
                                                {service.subtitle}
                                            </span>
                                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 bg-slate-950/25 text-white backdrop-blur-md transition group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                                                <ArrowUpRight size={17} />
                                            </span>
                                        </div>
                                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                                            <span className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                                                <Icon size={16} />
                                                {service.number} / Tribus TSG
                                            </span>
                                            <h3 className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">{service.title}</h3>
                                            <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75 transition group-hover:text-white">
                                                View image <ArrowRight size={14} />
                                            </span>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </section>

                <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
                    <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl bg-brand-navy p-6 text-white sm:p-9 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Start a conversation</p>
                            <h2 className="mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl">Have a project in mind?</h2>
                            <p className="mt-3 text-sm leading-7 text-slate-300">Tell us what you need and our team can help identify the right service for your organisation.</p>
                        </div>
                        <Link to="/contact" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-brand-gold px-5 py-3.5 text-sm font-bold text-brand-navy transition hover:bg-amber-300">
                            Talk to our team <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>

            {selectedEntry && (
                <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/90 p-4 backdrop-blur-sm sm:p-8">
                    <button className="absolute inset-0 cursor-default" type="button" aria-label="Close image preview" onClick={() => setSelectedIndex(null)} />
                    <div className="relative z-10 w-full max-w-6xl" role="dialog" aria-modal="true" aria-labelledby="gallery-preview-title">
                        <div className="mb-3 flex items-center justify-between gap-4 text-white">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold">{selectedEntry.service.title}</p>
                                <h2 id="gallery-preview-title" className="mt-1 text-sm font-semibold sm:text-base">{selectedEntry.imageAlt}</h2>
                            </div>
                            <button className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20" type="button" aria-label="Close image preview" onClick={() => setSelectedIndex(null)}><X size={20} /></button>
                        </div>
                        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
                            <img className="mx-auto max-h-[72vh] w-full object-contain" src={selectedEntry.image} alt={selectedEntry.imageAlt} />
                            {visibleEntries.length > 1 && (
                                <>
                                    <button className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/50 text-white backdrop-blur transition hover:bg-slate-950/80 sm:left-5" type="button" aria-label="Previous image" onClick={() => setSelectedIndex((index) => index === null ? index : (index - 1 + visibleEntries.length) % visibleEntries.length)}><ArrowLeft size={19} /></button>
                                    <button className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/50 text-white backdrop-blur transition hover:bg-slate-950/80 sm:right-5" type="button" aria-label="Next image" onClick={() => setSelectedIndex((index) => index === null ? index : (index + 1) % visibleEntries.length)}><ArrowRight size={19} /></button>
                                </>
                            )}
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-4 text-xs text-slate-300">
                            <span>{(selectedIndex ?? 0) + 1} of {visibleEntries.length}</span>
                            <Link className="font-semibold text-brand-gold transition hover:text-amber-200" to={`/services/${selectedEntry.service.slug}`} onClick={() => setSelectedIndex(null)}>Explore this service</Link>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
