import {
    ArrowRight,
    ArrowUpRight,
    Factory,
    GraduationCap,
    Lightbulb,
    Server,
    ShieldCheck,
    UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const capabilities = [
    { icon: UserRound, label: 'Security & facilities services' },
    { icon: ShieldCheck, label: 'Security systems' },
    { icon: Server, label: 'ICT infrastructure & support' },
    { icon: Lightbulb, label: 'Consultancy & assessments' },
    { icon: GraduationCap, label: 'Training & preparedness' },
    { icon: Factory, label: 'Branding & manufacturing' },
]

export default function Hero() {
    return (
        <section
            id="home"
            aria-labelledby="hero-heading"
            className="relative isolate overflow-hidden bg-brand-navy text-white"
        >
            <img
                src={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 -z-20 bg-[#07111f]/65" />
            <div className="absolute inset-0 -z-20 bg-linear-to-r from-[#081321] via-[#081321]/90 to-[#081321]/45" />
            <div className="absolute inset-0 -z-20 bg-linear-to-t from-[#081321] via-transparent to-[#081321]/25" />

            <div className="mx-auto grid min-h-155 max-w-7xl items-center gap-12 px-5 pb-14 pt-32 sm:px-8 lg:min-h-170 lg:grid-cols-[1fr_340px] lg:gap-16 lg:px-8">
                <div className="max-w-3xl">
                    <div className="mb-6 flex items-center gap-3">
                        <span className="h-px w-9 bg-brand-gold" />
                        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                            Tribus Technical Services Group
                        </p>
                    </div>

                    <h1
                        id="hero-heading"
                        className="max-w-3xl font-heading text-[42px] font-bold leading-[1.06] tracking-[-0.04em] sm:text-6xl lg:text-[68px]"
                    >
                        Protecting people.
                        <span className="mt-2 block text-brand-gold">
                            Powering progress.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
                        Integrated security, technology, facilities,
                        specialist training and manufacturing solutions
                        for organisations and communities.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link
                            to="/services"
                            className="inline-flex min-h-12 items-center gap-3 bg-brand-gold px-6 text-xs font-bold text-brand-navy transition-colors hover:bg-amber-300"
                        >
                            Explore our services
                            <ArrowRight size={16} />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex min-h-12 items-center gap-3 border border-white/35 px-6 text-xs font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                        >
                            Contact our team
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5">
                        {['Security', 'Technology', 'Training', 'Manufacturing'].map(
                            (item, index) => (
                                <span
                                    key={item}
                                    className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-300"
                                >
                                    {item}
                                    {index !== 3 && (
                                        <span className="text-brand-gold">/</span>
                                    )}
                                </span>
                            ),
                        )}
                    </div>
                </div>

                <aside className="relative border border-white/15 bg-[#081321]/75 p-6 backdrop-blur-md sm:p-7">
                    <div className="mb-6 flex items-start justify-between">
                        <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                What we bring together
                            </p>
                            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight">
                                Our capabilities
                            </h2>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center border border-brand-gold/30 text-brand-gold">
                            <ShieldCheck size={20} strokeWidth={1.5} />
                        </div>
                    </div>

                    <div className="divide-y divide-white/10 border-y border-white/10">
                        {capabilities.map(({ icon: Icon, label }, index) => (
                            <Link
                                key={label}
                                to="/services"
                                className="group flex items-center gap-3 py-4"
                            >
                                <span className="w-5 font-mono text-[10px] text-slate-500">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <Icon
                                    size={17}
                                    strokeWidth={1.6}
                                    className="shrink-0 text-brand-gold"
                                />

                                <span className="flex-1 text-xs font-medium text-slate-200 transition-colors group-hover:text-white">
                                    {label}
                                </span>

                                <ArrowUpRight
                                    size={14}
                                    className="text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-gold"
                                />
                            </Link>
                        ))}
                    </div>

                    <Link
                        to="/services"
                        className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold transition-colors hover:text-amber-300"
                    >
                        View all services
                        <ArrowRight size={14} />
                    </Link>
                </aside>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-gold/50 to-transparent" />
        </section>
    )
}
