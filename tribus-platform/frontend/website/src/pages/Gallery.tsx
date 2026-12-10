
import { useState } from 'react'
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Camera,
    Images,
    MoveUpRight,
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

const styles = `
.tribus-gallery {
    --gallery-navy: #101c32;
    --gallery-gold: #d9a441;
    background: #f8f9fb;
    overflow: hidden;
}

.tribus-gallery .gallery-hero {
    background: var(--gallery-navy);
    position: relative;
    isolation: isolate;
}

.tribus-gallery .hero-image {
    animation: galleryHeroReveal 1.4s ease both;
}

.tribus-gallery .hero-image img {
    animation: galleryImageDrift 14s ease-in-out infinite alternate;
}

.tribus-gallery .gallery-card {
    opacity: 0;
    animation: galleryCardReveal .8s cubic-bezier(.2,.7,.2,1) forwards;
    animation-delay: var(--card-delay, 0ms);
}

.tribus-gallery .gallery-card img {
    transition: transform 1s cubic-bezier(.2,.7,.2,1);
}

.tribus-gallery .gallery-card:hover img {
    transform: scale(1.09);
}

.tribus-gallery .gallery-card .card-overlay {
    transition: opacity .5s ease;
}

.tribus-gallery .gallery-card:hover .card-overlay {
    opacity: .95;
}

.tribus-gallery .gallery-card .card-arrow {
    transition: transform .35s ease, background .35s ease;
}

.tribus-gallery .gallery-card:hover .card-arrow {
    transform: translate(3px,-3px);
    background: var(--gallery-gold);
    color: var(--gallery-navy);
}

.tribus-gallery .gallery-number {
    font-variant-numeric: tabular-nums;
}

.tribus-gallery .gallery-scroll {
    animation: galleryBounce 2s ease-in-out infinite;
}

@keyframes galleryHeroReveal {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

@keyframes galleryImageDrift {
    from { transform: scale(1.02); }
    to { transform: scale(1.12); }
}

@keyframes galleryCardReveal {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes galleryBounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(7px); }
}

@media (prefers-reduced-motion: reduce) {
    .tribus-gallery *,
    .tribus-gallery *::before,
    .tribus-gallery *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
        scroll-behavior: auto !important;
    }

    .tribus-gallery .gallery-card {
        opacity: 1;
    }
}
`

export default function Gallery() {
    const [loadedImages, setLoadedImages] = useState<string[]>([])

    const totalImages = galleryEntries.length
    const totalServices = services.length

    return (
        <>
            <PageMeta
                title="Gallery | Tribus TSG"
                description="Discover the work, people and capabilities behind Tribus TSG through our security, ICT, consulting, training and specialist services."
                path="/gallery"
            />

            <style>{styles}</style>

            <main className="tribus-gallery text-slate-900">

                {/* CINEMATIC HERO */}

                <section className="gallery-hero min-h-[650px] lg:min-h-[760px] text-white">
                    <div className="absolute inset-0 -z-10">
                        <div className="hero-image absolute inset-0">
                            <img
                                src={galleryImagePath(securityGuardingPhotos[0].filename)}
                                alt="Tribus security operations"
                                className="h-full w-full object-cover opacity-35"
                                fetchPriority="high"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#101c32] via-[#101c32]/85 to-[#101c32]/35" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101c32] via-transparent to-[#101c32]/20" />
                    </div>

                    <div className="relative mx-auto flex min-h-[650px] max-w-[1600px] flex-col justify-between px-6 pb-12 pt-24 sm:px-10 lg:min-h-[760px] lg:px-16 lg:pb-16 lg:pt-32">

                        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                            <span className="h-px w-9 bg-brand-gold" />
                            Tribus TSG / Visual portfolio
                        </div>

                        <div className="grid items-end gap-12 lg:grid-cols-[1fr_320px]">

                            <div className="max-w-4xl">
                                <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                                    People. Expertise. Impact.
                                </p>

                                <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[88px]">
                                    Our work.
                                    <br />
                                    <span className="text-brand-gold">
                                        Our story.
                                    </span>
                                </h1>

                                <p className="mt-8 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
                                    A visual journey through the people,
                                    expertise and solutions that define
                                    Tribus TSG. Discover what we do and
                                    how we deliver.
                                </p>

                                <a
                                    href="#gallery-collection"
                                    className="mt-10 inline-flex items-center gap-4 rounded-lg bg-brand-gold px-7 py-4 text-xs font-bold uppercase tracking-wider text-brand-navy transition hover:bg-amber-300"
                                >
                                    Explore our work
                                    <ArrowRight size={17} />
                                </a>
                            </div>

                            <div className="hidden border-l border-white/20 pl-8 lg:block">
                                <div className="mb-8">
                                    <p className="text-4xl font-bold text-white">
                                        {String(totalImages).padStart(2, '0')}
                                    </p>
                                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                        Gallery photographs
                                    </p>
                                </div>

                                <div>
                                    <p className="text-4xl font-bold text-white">
                                        {String(totalServices).padStart(2, '0')}
                                    </p>
                                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                        Service areas
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/15 pt-6">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                                Scroll to discover
                            </span>
                            <ArrowDown className="gallery-scroll text-brand-gold" size={20} />
                        </div>
                    </div>
                </section>

                {/* GALLERY INTRODUCTION */}

                <section
                    id="gallery-collection"
                    className="px-6 pb-12 pt-24 sm:px-10 lg:px-16 lg:pb-16 lg:pt-32"
                >
                    <div className="mx-auto max-w-[1450px]">

                        <div className="flex flex-col justify-between gap-8 border-b border-slate-200 pb-10 md:flex-row md:items-end">

                            <div>
                                <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-amber-700">
                                    <Images size={16} />
                                    The collection
                                </div>

                                <h2 className="font-heading text-3xl font-bold tracking-tight text-[#101c32] sm:text-5xl">
                                    A closer look at
                                    <br />
                                    <span className="text-slate-400">
                                        what we deliver.
                                    </span>
                                </h2>
                            </div>

                            <p className="max-w-md text-sm leading-7 text-slate-500">
                                From professional security operations to
                                technology and specialist solutions,
                                explore the different capabilities that
                                make up the Tribus portfolio.
                            </p>
                        </div>

                        {/* IMAGE GRID */}

                        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {galleryEntries.map(({ service, image, imageAlt }, index) => {
                                const Icon = service.icon
                                const imageLoaded = loadedImages.includes(image)

                                return (
                                    <Link
                                        key={`${service.slug}-${image}`}
                                        to={`/services/${service.slug}`}
                                        aria-label={`Explore ${service.title}`}
                                        className="gallery-card group relative isolate aspect-[4/3] overflow-hidden rounded-xl bg-[#101c32] shadow-sm"
                                        style={{
                                            '--card-delay': `${Math.min(index * 75, 750)}ms`,
                                        } as React.CSSProperties}
                                    >
                                        <img
                                            src={image}
                                            alt={imageAlt}
                                            loading={index < 3 ? 'eager' : 'lazy'}
                                            decoding="async"
                                            onLoad={() => {
                                                setLoadedImages((previous) =>
                                                    previous.includes(image)
                                                        ? previous
                                                        : [...previous, image],
                                                )
                                            }}
                                            className={`absolute inset-0 h-full w-full object-cover ${
                                                imageLoaded ? 'opacity-100' : 'opacity-0'
                                            } transition-opacity duration-700`}
                                        />

                                        <div className="card-overlay absolute inset-0 bg-gradient-to-t from-[#101c32] via-[#101c32]/20 to-transparent opacity-80" />

                                        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                                            {String(index + 1).padStart(2, '0')}
                                            <span className="h-1 w-1 rounded-full bg-brand-gold" />
                                            {service.subtitle}
                                        </div>

                                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">

                                            <div>
                                                <div className="mb-3 flex items-center gap-2 text-amber-300">
                                                    <Icon size={17} />
                                                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                                                        Tribus TSG
                                                    </span>
                                                </div>

                                                <h3 className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">
                                                    {service.title}
                                                </h3>

                                                <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                                                    Explore service
                                                    <ArrowUpRight size={14} />
                                                </span>
                                            </div>

                                            <span className="card-arrow flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 text-white">
                                                <MoveUpRight size={18} />
                                            </span>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* BOTTOM CTA */}

                <section className="px-6 pb-20 pt-12 sm:px-10 lg:px-16 lg:pb-28">
                    <div className="mx-auto max-w-[1450px] overflow-hidden rounded-2xl bg-[#101c32] px-8 py-12 text-white sm:px-14 sm:py-16">

                        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

                            <div>
                                <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                                    <Camera size={16} />
                                    Beyond the gallery
                                </div>

                                <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight sm:text-5xl">
                                    Let's build something
                                    <span className="text-brand-gold"> meaningful.</span>
                                </h2>

                                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">
                                    Discover how Tribus TSG can support
                                    your organisation with reliable,
                                    professional and innovative solutions.
                                </p>
                            </div>

                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-4 rounded-lg bg-brand-gold px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#101c32] transition hover:bg-amber-300"
                            >
                                Talk to our team
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
        </>
    )
}
