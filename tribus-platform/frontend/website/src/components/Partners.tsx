
import { useState } from 'react'
import { ArrowUpRight, Building2 } from 'lucide-react'

import centumLogo from '../assets/partners/centum-logo.png'
import hacoLogo from '../assets/partners/haco-logo.webp'

const logoPath = (filename: string, extension = 'jpg') =>
    `${import.meta.env.BASE_URL}images/partners/${filename}.${extension}`

const organizations = [
    { name: 'Carrefour', logo: logoPath('carrefour', 'svg') },
    { name: 'LC Waikiki', logo: logoPath('lc-waikiki') },
    { name: 'ORCA', logo: logoPath('orca') },
    { name: 'Decathlon', logo: logoPath('decathlon') },
    { name: 'Holiday Inn', logo: logoPath('holiday-inn') },
    { name: 'Coca-Cola Beverages Africa', logo: logoPath('coca-cola', 'svg') },
    { name: 'CARE', logo: logoPath('care') },
    { name: 'International Monetary Fund', logo: logoPath('international-monetary-fund') },
    { name: 'Centum', logo: centumLogo },
    { name: 'SABIS', logo: logoPath('sabis') },
    { name: 'Africa Crest Education Holdings', logo: logoPath('africa-crest-education-holdings') },
    { name: 'Fairview Hotel', logo: logoPath('fairview-hotel') },
    { name: 'European Union', logo: logoPath('european-union', 'svg') },
    { name: 'Vipingo Development Limited', logo: logoPath('vipingo-development') },
    { name: 'Australian High Commission, Kenya', logo: logoPath('australian-high-commission') },
    { name: 'Two Rivers', logo: logoPath('two-rivers') },
    { name: 'Haco', logo: hacoLogo },
    { name: 'e.KRAAL', logo: logoPath('e-kraal') },
    { name: 'The World Bank', logo: logoPath('world-bank', 'svg') },
    { name: 'IFAD', logo: logoPath('ifad') },
    { name: 'IOM - UN Migration', logo: logoPath('iom-un-migration') },
    { name: 'Pearl Marina', logo: logoPath('pearl-marina') },
]

function PartnerLogo({
    name,
    logo,
    index,
    left,
    top,
}: {
    name: string
    logo: string
    index: number
    left: string
    top: string
}) {
    const [failed, setFailed] = useState(false)

    const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0])
        .join('')
        .toUpperCase()

    return (
        <div
            className="partner-node group absolute z-10 flex h-16 w-[76px] items-center justify-center sm:h-24 sm:w-32"
            style={{
                left,
                top,
                animationDelay: `${(index % 7) * -0.8}s`,
                '--node-delay': `${index * 65}ms`,
            } as React.CSSProperties}
            title={name}
        >
            {!failed ? (
                <img
                    src={logo}
                    alt={`${name} logo`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="
                        max-h-[39px] max-w-[72px]
                        object-contain
                        opacity-80
                        drop-shadow-[0_0_8px_rgba(255,255,255,0.08)]
                        transition-all duration-500 ease-out
                        group-hover:scale-125
                        group-hover:opacity-100
                        group-hover:drop-shadow-[0_0_20px_rgba(212,175,55,0.55)]
                        sm:max-h-[58px] sm:max-w-[115px]
                    "
                />
            ) : (
                <span className="text-lg font-bold tracking-widest text-brand-gold">
                    {initials}
                </span>
            )}

            {/* Hover identification */}
            <span className="
                pointer-events-none absolute -bottom-5 left-1/2
                z-30 w-max max-w-[170px]
                -translate-x-1/2 translate-y-2
                text-center text-[9px] font-medium tracking-wide
                text-white/80 opacity-0
                transition-all duration-300
                group-hover:translate-y-0 group-hover:opacity-100
            ">
                {name}
            </span>
        </div>
    )
}

export default function Partners() {
    const outerRing = organizations.slice(0, 12)
    const innerRing = organizations.slice(12)

    const getPosition = (
        index: number,
        total: number,
        radiusX: number,
        radiusY: number,
        offset = 0,
    ) => {
        const angle = (index / total) * Math.PI * 2 + offset

        return {
            left: `${50 + Math.cos(angle) * radiusX}%`,
            top: `${50 + Math.sin(angle) * radiusY}%`,
        }
    }

    return (
        <section
            id="partners"
            aria-labelledby="partners-heading"
            className="relative isolate overflow-hidden bg-brand-navy px-5 py-24 text-white sm:py-28 lg:px-8"
        >
            <style>{`
                @keyframes partner-float {
                    0%, 100% {
                        translate: 0 0;
                    }
                    50% {
                        translate: 0 -12px;
                    }
                }

                @keyframes orbit-clockwise {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }

                @keyframes orbit-counter {
                    from {
                        transform: rotate(360deg);
                    }
                    to {
                        transform: rotate(0deg);
                    }
                }

                @keyframes core-pulse {
                    0%, 100% {
                        opacity: .45;
                        transform: scale(.92);
                    }
                    50% {
                        opacity: .85;
                        transform: scale(1.08);
                    }
                }

                @keyframes light-sweep {
                    0% {
                        transform: translateX(-120%);
                    }
                    100% {
                        transform: translateX(120%);
                    }
                }

                @keyframes node-appear {
                    from {
                        opacity: 0;
                        scale: .65;
                    }
                    to {
                        opacity: 1;
                        scale: 1;
                    }
                }

                .partner-node {
                    transform: translate(-50%, -50%);
                    animation:
                        node-appear .9s cubic-bezier(.2,.8,.2,1) both,
                        partner-float 6s ease-in-out infinite;
                    animation-delay: var(--node-delay, 0ms), 0s;
                }

                .partner-node:hover {
                    z-index: 40;
                }

                .orbit-clockwise {
                    animation: orbit-clockwise 65s linear infinite;
                }

                .orbit-counter {
                    animation: orbit-counter 48s linear infinite;
                }

                .core-pulse {
                    animation: core-pulse 4s ease-in-out infinite;
                }

                .light-sweep {
                    animation: light-sweep 9s ease-in-out infinite;
                }

                @media (prefers-reduced-motion: reduce) {
                    .partner-node,
                    .orbit-clockwise,
                    .orbit-counter,
                    .core-pulse,
                    .light-sweep {
                        animation: none !important;
                    }

                    .partner-node {
                        opacity: 1;
                    }
                }
            `}</style>

            {/* Cinematic background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    backgroundImage: `
                        radial-gradient(ellipse at 50% 48%, rgba(30,90,145,0.17), transparent 48%),
                        radial-gradient(ellipse at 10% 10%, rgba(212,175,55,0.08), transparent 35%),
                        radial-gradient(ellipse at 90% 85%, rgba(35,100,180,0.10), transparent 38%)
                    `,
                }}
            />

            {/* Subtle technical background grid */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)
                    `,
                    backgroundSize: '75px 75px',
                    maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
                }}
            />

            {/* Ambient lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-48 top-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-48 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-gold/[0.07] blur-[140px]"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Section heading */}
                <div className="mb-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">

                    <div className="max-w-3xl">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-10 bg-brand-gold" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                                Our global network
                            </span>
                        </div>

                        <h2
                            id="partners-heading"
                            className="font-heading text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-6xl"
                        >
                            Connected by trust.
                            <span className="mt-2 block text-brand-gold">
                                Driven by excellence.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                            Strong relationships create lasting impact.
                            We are proud to be connected with organisations
                            across diverse industries and sectors.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 sm:pb-2">
                        <span className="font-heading text-5xl font-semibold text-white">
                            {String(organizations.length).padStart(2, '0')}
                        </span>

                        <div className="border-l border-white/20 pl-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                Network
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                                Partner organisations
                            </p>
                        </div>
                    </div>
                </div>

                {/* Cinematic orbital stage */}
                <div className="relative mx-auto w-full max-w-[1050px]">

                    <div className="relative h-[510px] overflow-hidden sm:h-[650px]">

                        {/* Light sweep */}
                        <div
                            aria-hidden="true"
                            className="light-sweep pointer-events-none absolute inset-y-0 left-0 z-0 w-1/3 bg-gradient-to-r from-transparent via-blue-300/[0.035] to-transparent"
                        />

                        {/* Outer orbital ring */}
                        <div
                            aria-hidden="true"
                            className="orbit-clockwise pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
                            style={{
                                border: '1px solid rgba(255,255,255,0.10)',
                                boxShadow: '0 0 35px rgba(50,120,190,0.04)',
                            }}
                        >
                            <span className="absolute left-[12%] top-[15%] h-1.5 w-1.5 rounded-full bg-brand-gold shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
                            <span className="absolute right-[12%] bottom-[15%] h-1 w-1 rounded-full bg-blue-300 shadow-[0_0_12px_rgba(100,180,255,0.9)]" />
                        </div>

                        {/* Inner orbital ring */}
                        <div
                            aria-hidden="true"
                            className="orbit-counter pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[69%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
                            style={{
                                border: '1px dashed rgba(212,175,55,0.19)',
                            }}
                        >
                            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold shadow-[0_0_16px_rgba(212,175,55,0.8)]" />
                        </div>

                        {/* Central ambient glow */}
                        <div
                            aria-hidden="true"
                            className="core-pulse pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.13] blur-[65px] sm:h-[350px] sm:w-[350px]"
                        />

                        {/* Central identity */}
                        <div className="absolute left-1/2 top-1/2 z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center text-center sm:h-44 sm:w-44">

                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold shadow-[0_0_30px_rgba(212,175,55,0.15)] sm:h-12 sm:w-12">
                                <Building2 size={24} strokeWidth={1.3} />
                            </div>

                            <p className="font-heading text-xl font-bold tracking-[0.17em] text-white sm:text-2xl">
                                TRIBUS
                            </p>

                            <p className="mt-1 text-[9px] font-semibold tracking-[0.42em] text-brand-gold">
                                TSG
                            </p>

                            <span className="mt-3 h-px w-10 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

                            <p className="mt-2 text-[8px] uppercase tracking-[0.2em] text-slate-400">
                                Built on relationships
                            </p>
                        </div>

                        {/* Outer logo constellation */}
                        {outerRing.map((organization, index) => {
                            const position = getPosition(
                                index,
                                outerRing.length,
                                44,
                                42,
                                -Math.PI / 2,
                            )

                            return (
                                <PartnerLogo
                                    key={organization.name}
                                    name={organization.name}
                                    logo={organization.logo}
                                    index={index}
                                    {...position}
                                />
                            )
                        })}

                        {/* Inner logo constellation */}
                        {innerRing.map((organization, index) => {
                            const position = getPosition(
                                index,
                                innerRing.length,
                                31,
                                29,
                                -Math.PI / 2 + Math.PI / innerRing.length,
                            )

                            return (
                                <PartnerLogo
                                    key={organization.name}
                                    name={organization.name}
                                    logo={organization.logo}
                                    index={index + outerRing.length}
                                    {...position}
                                />
                            )
                        })}

                    </div>

                    {/* Stage caption */}
                    <div className="mt-1 flex items-center justify-between border-t border-white/[0.08] pt-5">
                        <div className="flex items-center gap-3">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-50" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gold" />
                            </span>

                            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                                A connected ecosystem
                            </span>
                        </div>

                        <span className="text-[9px] tracking-[0.15em] text-slate-500">
                            01 — {String(organizations.length).padStart(2, '0')}
                        </span>
                    </div>
                </div>

                {/* Closing statement */}
                <div className="relative mt-20 overflow-hidden border-t border-white/10 pt-9">
                    <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">

                        <div>
                            <p className="font-heading text-xl font-semibold text-white sm:text-2xl">
                                The next connection could be yours.
                            </p>

                            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">
                                Let's explore how Tribus TSG can support
                                your organisation with dependable solutions.
                            </p>
                        </div>

                        <a
                            href="/#contact"
                            className="group inline-flex w-fit shrink-0 items-center gap-4 border-b border-brand-gold/50 pb-3 text-sm font-semibold text-brand-gold transition-all duration-300 hover:gap-6 hover:border-brand-gold hover:text-white"
                        >
                            Start a conversation

                            <ArrowUpRight
                                size={19}
                                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}
