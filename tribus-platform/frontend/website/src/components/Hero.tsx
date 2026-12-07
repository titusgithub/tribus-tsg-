
import { ArrowRight, ArrowUpRight, Building2, ShieldCheck, Zap } from 'lucide-react'

export default function Hero() {
    return (
        <section
            id="home"
            className="relative isolate min-h-[680px] overflow-hidden bg-brand-navy text-white"
        >
            {/* Background photography */}
            <div className="absolute inset-0 -z-20">
                <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2200&q=85"
                    alt="Modern digital technology and security infrastructure"
                    className="h-full w-full object-cover object-center"
                />
            </div>

            {/* Dark overlays */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/25" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/20" />
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:72px_72px]" />

            {/* Decorative element */}
            <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-20 top-32 -z-10 h-72 w-72 rounded-full border border-brand-gold/20" />

            <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-28 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
                <div className="max-w-3xl">

                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-brand-gold/30 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-brand-gold" />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                            Integrated Business Solutions
                        </span>
                    </div>

                    <h1 className="font-heading text-[44px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[72px]">
                        Building better
                        <span className="block text-brand-gold">
                            possibilities.
                        </span>
                        Delivering real impact.
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                        Connecting people, technology and expertise to help organisations
                        strengthen operations, improve performance and move forward with
                        confidence.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <a
                            href="#service-list"
                            className="group inline-flex items-center justify-center gap-3 rounded-md bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-amber-300"
                        >
                            Explore our services
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-3 rounded-md border border-white/30 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-brand-gold hover:bg-white/10"
                        >
                            Talk to our team
                            <ArrowUpRight size={17} />
                        </a>
                    </div>

                    <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
                        <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10">
                                <ShieldCheck className="text-brand-gold" size={17} />
                            </span>
                            <span className="text-xs font-semibold text-slate-300">Practical solutions</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5">
                                <Building2 className="text-white" size={17} />
                            </span>
                            <span className="text-xs font-semibold text-slate-300">People-focused expertise</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5">
                                <Zap className="text-white" size={17} />
                            </span>
                            <span className="text-xs font-semibold text-slate-300">Technology-driven approach</span>
                        </div>
                    </div>
                </div>

                <aside className="hidden border-l border-brand-gold/30 pl-8 lg:block">
                    <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-gold">
                        Connected capability
                    </p>
                    <div className="mt-5 space-y-px border-y border-white/10">
                        {[
                            ['01', 'Security & governance'],
                            ['02', 'Training & development'],
                            ['03', 'Technical services'],
                            ['04', 'Manufacturing'],
                        ].map(([number, label]) => (
                            <div key={number} className="flex items-center gap-4 border-b border-white/10 py-4 last:border-b-0">
                                <span className="text-[10px] font-bold text-brand-gold">{number}</span>
                                <span className="text-sm font-semibold text-slate-200">{label}</span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-5 max-w-[280px] text-xs leading-6 text-slate-400">
                        One partner. Four connected areas of expertise.
                    </p>
                </aside>
            </div>

            <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/50 lg:flex">
                <span>Scroll to explore</span>
                <span className="h-px w-12 bg-brand-gold" />
            </div>
        </section>
    )
}
