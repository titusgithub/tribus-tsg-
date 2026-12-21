
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { services } from '../data/services'

export default function IntegratedCapabilities() {
    return (
        <section
            id="integrated-model"
            aria-labelledby="integrated-model-heading"
            className="relative scroll-mt-20 overflow-hidden bg-[#101c30] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
            {/* Background decoration */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            <div className="absolute -right-40 -top-40 size-[500px] rounded-full border border-white/[0.06]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Heading */}
                <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-9 bg-amber-400" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300">
                                The Tribus model
                            </span>
                        </div>

                        <h2
                            id="integrated-model-heading"
                            className="mt-6 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                        >
                            Four divisions.
                            <span className="block text-amber-400">
                                One integrated capability.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-sm leading-7 text-slate-300 lg:justify-self-end">
                        Our strength comes from bringing specialist people,
                        expertise, technology and equipment together. Each
                        division contributes to one coordinated approach to
                        safety, security and resilience.
                    </p>
                </div>

                {/* Desktop integrated model */}
                <div className="relative mt-16 hidden min-h-[590px] lg:block">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1000 590"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 size-full"
                    >
                        <defs>
                            <linearGradient id="tribus-line" x1="0" x2="1">
                                <stop offset="0%" stopColor="#d99b35" stopOpacity=".15" />
                                <stop offset="50%" stopColor="#fbbf24" stopOpacity=".85" />
                                <stop offset="100%" stopColor="#d99b35" stopOpacity=".15" />
                            </linearGradient>
                        </defs>

                        <path
                            d="M250 145 L500 295 L750 145"
                            fill="none"
                            stroke="url(#tribus-line)"
                            strokeWidth="1.5"
                        />

                        <path
                            d="M250 445 L500 295 L750 445"
                            fill="none"
                            stroke="url(#tribus-line)"
                            strokeWidth="1.5"
                        />

                        <path
                            d="M250 145 L250 445 M750 145 L750 445"
                            fill="none"
                            stroke="#d99b35"
                            strokeOpacity=".2"
                            strokeDasharray="4 8"
                        />

                        <circle cx="500" cy="295" r="5" fill="#fbbf24" />
                    </svg>

                    {/* Central identity */}
                    <div className="absolute left-1/2 top-1/2 z-10 flex size-64 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-amber-400/40 bg-[#15243a] text-center shadow-[0_0_90px_rgba(245,158,11,0.12)]">
                        <div className="flex size-14 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400">
                            <ShieldCheck size={29} strokeWidth={1.5} />
                        </div>

                        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-400">
                            Tribus TSG
                        </p>

                        <h3 className="mt-2 max-w-[190px] font-heading text-xl font-bold leading-snug">
                            Integrated Safety, Security & Resilience
                        </h3>

                        <span className="mt-4 h-px w-10 bg-amber-400/60" />

                        <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-slate-400">
                            One coordinated model
                        </p>
                    </div>

                    {/* Four photographic division panels */}
                    {services.map((service, index) => {
                        const Icon = service.icon

                        const positions = [
                            'left-0 top-0',
                            'right-0 top-0',
                            'bottom-0 left-0',
                            'bottom-0 right-0',
                        ]

                        return (
                            <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className={`group absolute z-20 flex min-h-[225px] w-[34%] max-w-[370px] flex-col justify-end overflow-hidden border border-white/15 p-6 transition duration-500 hover:border-amber-400 ${positions[index] ?? ''}`}
                            >
                                <img
                                    src={service.image}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-[#071323]/95 via-[#101c30]/75 to-[#101c30]/35 transition duration-300 group-hover:from-[#071323]/90 group-hover:via-[#101c30]/65" />

                                <div className="absolute inset-0 border-b-2 border-amber-400/0 transition group-hover:border-amber-400" />

                                <div className="relative">
                                    <div className="flex items-center justify-between">
                                        <div className="flex size-10 items-center justify-center border border-amber-400/40 bg-[#101c30]/70 text-amber-400 backdrop-blur-sm transition group-hover:bg-amber-400 group-hover:text-[#101c30]">
                                            <Icon size={20} />
                                        </div>

                                        <span className="font-mono text-xs text-amber-300">
                                            {service.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-white transition group-hover:text-amber-300 xl:text-xl">
                                        {service.title}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-200">
                                        {service.description}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                                        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-200">
                                            Explore division
                                        </span>

                                        <ArrowUpRight
                                            size={17}
                                            className="text-amber-400 transition group-hover:-translate-y-1 group-hover:translate-x-1"
                                        />
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>

                {/* Mobile and tablet layout */}
                <div className="mt-12 lg:hidden">
                    <div className="mx-auto flex max-w-md flex-col items-center border border-amber-400/40 bg-[#15243a] px-6 py-8 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400">
                            <ShieldCheck size={25} />
                        </div>

                        <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400">
                            Tribus TSG
                        </span>

                        <h3 className="mt-3 max-w-xs font-heading text-xl font-bold leading-snug">
                            Integrated Safety, Security & Resilience
                        </h3>

                        <p className="mt-2 text-xs text-slate-400">
                            One coordinated operating model
                        </p>
                    </div>

                    <div className="mx-auto h-9 w-px bg-amber-400/70" />

                    <div className="grid gap-4 sm:grid-cols-2">
                        {services.map((service) => {
                            const Icon = service.icon

                            return (
                                <Link
                                    key={service.slug}
                                    to={`/services/${service.slug}`}
                                    className="group relative flex min-h-[245px] flex-col justify-end overflow-hidden border border-white/15 p-5 transition hover:border-amber-400"
                                >
                                    <img
                                        src={service.image}
                                        alt=""
                                        aria-hidden="true"
                                        loading="lazy"
                                        className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-[#071323]/95 via-[#101c30]/70 to-[#101c30]/30" />

                                    <div className="relative">
                                        <div className="flex items-center justify-between">
                                            <div className="flex size-10 items-center justify-center border border-amber-400/40 bg-[#101c30]/70 text-amber-400 backdrop-blur-sm">
                                                <Icon size={20} />
                                            </div>

                                            <span className="font-mono text-xs text-amber-300">
                                                {service.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-white">
                                            {service.title}
                                        </h3>

                                        <p className="mt-2 text-xs leading-6 text-slate-200">
                                            {service.description}
                                        </p>

                                        <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-200">
                                                Explore division
                                            </span>

                                            <ArrowUpRight
                                                size={17}
                                                className="text-amber-400"
                                            />
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* Closing statement */}
                <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
                    <p className="max-w-2xl text-sm leading-7 text-slate-300">
                        Together, our capabilities help protect people,
                        property, information and operations through one
                        coordinated approach.
                    </p>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-wider text-amber-400 transition hover:text-amber-300"
                    >
                        Discuss your requirements
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    )
}
