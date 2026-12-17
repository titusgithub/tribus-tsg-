
import { useRef, useState } from 'react'
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Handshake,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const logoPath = (filename: string) =>
    `${import.meta.env.BASE_URL}images/partners/${encodeURIComponent(filename)}`

const organizations = [
    {
        name: 'African Crest Education Holdings',
        logo: logoPath('african crest education holdings logo.png'),
    },
    {
        name: 'Australian High Commission, Kenya',
        logo: logoPath('australian high commission.png'),
    },
    { name: 'CARE', logo: logoPath('care.png') },
    { name: 'Carrefour', logo: logoPath('carrefour.png') },
    { name: 'Centum', logo: logoPath('centum re logo.png') },
    {
        name: 'Coca-Cola Beverages Africa',
        logo: logoPath('cocacola.png'),
    },
    { name: 'Decathlon', logo: logoPath('decathlon.png') },
    { name: 'e.KRAAL', logo: logoPath('ekraal logo.png') },
    { name: 'European Union', logo: logoPath('european union.png') },
    { name: 'Fairview Hotel', logo: logoPath('fairview hotel logo.png') },
    { name: 'Haco Industries', logo: logoPath('haco industries logo.png') },
    { name: 'Holiday Inn', logo: logoPath('holliday inn.png') },
    { name: 'IFAD', logo: logoPath('ifad logo.png') },
    {
        name: 'International Monetary Fund',
        logo: logoPath('imf.png'),
    },
    { name: 'LC Waikiki', logo: logoPath('lc waikiki.png') },
    { name: 'ORCA Deco', logo: logoPath('orca deco.png') },
    { name: 'Pearl Marina', logo: logoPath('pearl marina logo.png') },
    { name: 'SABIS', logo: logoPath('sabis logo.png') },
    { name: 'Two Rivers', logo: logoPath('two rivers.png') },
    { name: 'UN Migration', logo: logoPath('un migration logo.png') },
    {
        name: 'Vipingo Development Limited',
        logo: logoPath('vipingo development limited logo.png'),
    },
    { name: 'World Food Programme', logo: logoPath('wfp logo.png') },
    { name: 'The World Bank', logo: logoPath('world bank logo.png') },
]

function PartnerCard({
    partner,
    index,
}: {
    partner: (typeof organizations)[number]
    index: number
}) {
    const [failed, setFailed] = useState(false)

    const initials = partner.name
        .split(/[\s-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase()

    return (
        <div
            className="partner-scroll-card group relative flex h-[100px] w-[145px] shrink-0 snap-start items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-white px-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_10px_25px_rgba(234,88,12,0.12)] sm:h-[110px] sm:w-[165px]"
            style={{ animationDelay: `${Math.min(index * 40, 700)}ms` }}
            title={partner.name}
        >
            {/* Orange top accent */}
            <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-linear-to-r from-orange-500 to-amber-400 transition-transform duration-300 group-hover:scale-x-100" />

            {/* Logo */}
            {!failed ? (
                <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="max-h-[65px] max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
            ) : (
                <span className="font-heading text-sm font-bold text-orange-700">
                    {initials}
                </span>
            )}

            {/* Name on hover */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full bg-brand-navy/95 px-1.5 py-1.5 text-center transition-transform duration-300 group-hover:translate-y-0">
                <span className="text-[8px] font-semibold uppercase tracking-wider text-white">
                    {partner.name}
                </span>
            </div>
        </div>
    )
}

export default function Partners() {
    const scrollRef = useRef<HTMLDivElement>(null)

    const scrollPartners = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return

        scrollRef.current.scrollBy({
            left:
                direction === 'right'
                    ? scrollRef.current.clientWidth * 0.75
                    : -scrollRef.current.clientWidth * 0.75,
            behavior: 'smooth',
        })
    }

    return (
        <section className="relative isolate overflow-hidden bg-[#FFF9F3] py-9 sm:py-11 lg:py-12">
            <style>{`
                .partner-scroll-area {
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                    scroll-behavior: smooth;
                }

                .partner-scroll-area::-webkit-scrollbar {
                    display: none;
                }

                @keyframes partner-appear {
                    from {
                        opacity: 0;
                        transform: translateY(14px) scale(.97);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                .partner-scroll-card {
                    opacity: 0;
                    animation: partner-appear 550ms cubic-bezier(.2,.7,.3,1) forwards;
                }

                @media (prefers-reduced-motion: reduce) {
                    .partner-scroll-card {
                        animation: none;
                        opacity: 1;
                        transform: none;
                    }

                    .partner-scroll-area {
                        scroll-behavior: auto;
                    }
                }
            `}</style>

            {/* Subtle orange background accents */}
            <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-64 w-64 rounded-full bg-orange-300/15 blur-[90px]" />
            <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-64 w-64 rounded-full bg-orange-400/10 blur-[90px]" />

            <div className="mx-auto max-w-7xl px-5 sm:px-8">

                {/* Heading */}
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div className="max-w-2xl">
                        <div className="mb-2 flex items-center gap-3">
                            <span className="h-[2px] w-7 bg-orange-500" />

                            <p className="text-[9px] font-bold uppercase tracking-[0.23em] text-orange-700">
                                Our network
                            </p>
                        </div>

                        <h2 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] text-brand-navy sm:text-3xl">
                            Strong relationships.
                            <span className="text-slate-400">
                                {' '}Shared success.
                            </span>
                        </h2>

                        <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                            Building lasting partnerships that create opportunities for collaboration, innovation and growth.
                        </p>
                    </div>

                    {/* Partner count */}
                    <div className="flex shrink-0 items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-lg border border-orange-200 bg-orange-50 text-orange-700">
                            <Handshake size={19} strokeWidth={1.5} />
                        </div>

                        <div>
                            <p className="font-heading text-2xl font-semibold leading-none text-brand-navy">
                                {String(organizations.length).padStart(2, '0')}
                            </p>

                            <p className="mt-1 text-[8px] font-bold uppercase tracking-wider text-slate-500">
                                Partner organisations
                            </p>
                        </div>
                    </div>
                </div>

                {/* Partner navigation */}
                <div className="mb-3 flex items-center justify-between">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                        Our valued partners
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollPartners('left')}
                            aria-label="Scroll partners left"
                            className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-brand-navy transition-all hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700"
                        >
                            <ArrowLeft size={15} />
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollPartners('right')}
                            aria-label="Scroll partners right"
                            className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-brand-navy transition-all hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700"
                        >
                            <ArrowRight size={15} />
                        </button>
                    </div>
                </div>

                {/* Horizontal scrolling showcase */}
                <div
                    ref={scrollRef}
                    tabIndex={0}
                    aria-label="Partner organisations. Scroll horizontally to explore."
                    className="partner-scroll-area flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden pb-3 focus-visible:outline-2 focus-visible:outline-orange-500"
                >
                    {organizations.map((partner, index) => (
                        <PartnerCard
                            key={partner.name}
                            partner={partner}
                            index={index}
                        />
                    ))}
                </div>

                {/* Scroll information */}
                <div className="mt-1 flex items-center justify-between">
                    <span className="text-[9px] text-slate-400">
                        Swipe or scroll to explore all partners
                    </span>

                    <span className="text-[9px] font-semibold text-orange-600">
                        23 organisations
                    </span>
                </div>

                {/* Footer */}
                <div className="mt-5 flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">
                    <p className="text-[11px] leading-5 text-slate-500">
                        Collaboration creates opportunities for meaningful, sustainable progress.
                    </p>

                    <Link
                        to="/contact"
                        className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-orange-400 pb-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-brand-navy transition-colors hover:text-orange-700"
                    >
                        Become a partner

                        <ArrowUpRight
                            size={14}
                            className="text-orange-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>
            </div>
        </section>
    )
}
