
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'

export default function Hero() {
    return (
        <section
            id="home"
            className="relative isolate min-h-[720px] overflow-hidden bg-brand-navy text-white"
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
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/45" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/20" />

            {/* Decorative element */}
            <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-20 top-32 -z-10 h-72 w-72 rounded-full border border-brand-gold/20" />

            <div className="mx-auto flex min-h-[720px] max-w-7xl items-center px-5 py-24 lg:px-8">
                <div className="max-w-3xl">

                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-brand-gold/30 bg-white/5 px-4 py-2 backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-brand-gold" />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                            Integrated Business Solutions
                        </span>
                    </div>

                    <h1 className="font-heading text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                        Building better
                        <span className="block text-brand-gold">
                            possibilities.
                        </span>
                        Delivering real impact.
                    </h1>

                    <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                        Connecting people, technology and expertise to help organisations
                        strengthen operations, improve performance and move forward with
                        confidence.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <a
                            href="#services"
                            className="group inline-flex items-center justify-center gap-3 rounded-md bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy transition duration-300 hover:-translate-y-1 hover:bg-amber-300"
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

                    <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-brand-gold" size={23} />
                            <span className="text-sm text-slate-300">
                                Practical solutions
                            </span>
                        </div>

                        <div className="h-5 w-px bg-white/20" />

                        <span className="text-sm text-slate-300">
                            People-focused expertise
                        </span>

                        <div className="h-5 w-px bg-white/20" />

                        <span className="text-sm text-slate-300">
                            Technology-driven approach
                        </span>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/50 lg:flex">
                <span>Scroll to explore</span>
                <span className="h-px w-12 bg-brand-gold" />
            </div>
        </section>
    )
}
