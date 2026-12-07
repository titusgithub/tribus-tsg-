import {
    ArrowRight,
    ArrowUpRight,
    Factory,
    GraduationCap,
    Lightbulb,
    Network,
    ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const capabilities = [
    { icon: ShieldCheck, label: 'Security systems' },
    { icon: Network, label: 'Networking & ICT' },
    { icon: Lightbulb, label: 'Consultancy & assessments' },
    { icon: GraduationCap, label: 'Training & preparedness' },
    { icon: Factory, label: 'Branding & manufacturing' },
]

export default function Hero() {
    return (
        <section
            id="home"
            className="relative isolate min-h-[690px] overflow-hidden bg-brand-navy text-white"
        >
            <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=75"
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/35" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/20" />
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:72px_72px]" />

            <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 pb-16 pt-32 lg:grid-cols-[minmax(0,1fr)_330px] lg:px-8">
                <div className="max-w-3xl">
                    <p className="mb-7 inline-flex items-center gap-3 border border-brand-gold/35 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                        Security / ICT / training / manufacturing
                    </p>
                    <h1 className="font-heading text-[42px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
                        Security. Technology.
                        <span className="block text-brand-gold">
                            Training. Manufacturing.
                        </span>
                    </h1>
                    <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                        From security systems and ICT infrastructure to consultancy,
                        specialist training, branding and manufacturing, Tribus TSG
                        brings practical services together for organisational needs.
                    </p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/services"
                            className="group inline-flex items-center justify-center gap-3 bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                        >
                            Explore services
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-3 border border-white/35 px-6 py-4 text-sm font-semibold text-white transition hover:border-brand-gold hover:bg-white/10"
                        >
                            Discuss a project
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>

                <aside className="hidden border-l border-brand-gold/40 pl-7 lg:block">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                        Our service range
                    </p>
                    <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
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
