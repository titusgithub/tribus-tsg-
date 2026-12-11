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
            className="relative isolate min-h-175 overflow-hidden bg-brand-navy text-white lg:min-h-190"
        >
            <img
                src={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-navy via-brand-navy/85 to-brand-navy/30" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand-navy via-transparent to-brand-navy/20" />
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] bg-size-[72px_72px]" />

            <div className="mx-auto grid min-h-175 max-w-7xl items-center gap-12 px-5 pb-16 pt-32 lg:min-h-190 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
                <div className="max-w-3xl">
                    <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-brand-gold/35 bg-white/6 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                        Security & facilities / systems / ICT / training / manufacturing
                    </p>
                    <h1 className="font-heading text-[42px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
                        Security. Technology.
                        <span className="block text-brand-gold">
                            Training. Manufacturing.
                        </span>
                    </h1>
                    <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                        From man-guarding, facilities management and corporate
                        cleaning to integrated security systems, ICT infrastructure,
                        consultancy, specialist training, branding and manufacturing,
                        Tribus TSG brings practical services together for organisational
                        needs.
                    </p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/services"
                            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy shadow-lg shadow-brand-gold/20 transition hover:-translate-y-0.5 hover:bg-amber-300"
                        >
                            Explore services
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/35 bg-white/4 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-brand-gold hover:bg-white/10"
                        >
                            Discuss a project
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>

                <aside className="hidden rounded-3xl border border-white/15 bg-slate-950/35 p-7 shadow-2xl backdrop-blur-xl lg:block">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                        Our service range
                    </p>
                    <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                        {capabilities.map(({ icon: Icon, label }) => (
                            <li
                                key={label}
                                className="flex items-center gap-3 py-4 text-sm font-medium text-slate-200"
                            >
                                <Icon size={17} className="shrink-0 text-brand-gold" />
                                {label}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-xs leading-6 text-slate-300">
                        Connected capabilities, from specialist advice and training to
                        technology systems and manufactured products.
                    </p>
                </aside>
            </div>
        </section>
    )
}
