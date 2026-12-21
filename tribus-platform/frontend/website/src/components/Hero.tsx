
import {
    ArrowRight,
    ArrowUpRight,
    Building2,
    Cpu,
    Factory,
    GraduationCap,
    ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const divisions = [
    {
        icon: GraduationCap,
        number: '01',
        label: 'Specialist Training & EdTech',
        description: 'Training, learning and preparedness',
        slug: 'edtech-training',
    },
    {
        icon: Cpu,
        number: '02',
        label: 'Integrated Technologies & Solutions',
        description: 'Security, ICT and digital systems',
        slug: 'integrated-technologies-solutions',
    },
    {
        icon: Building2,
        number: '03',
        label: 'Facilities Management & HR Services',
        description: 'People, facilities and operational support',
        slug: 'facilities-management-hr-services',
    },
    {
        icon: Factory,
        number: '04',
        label: 'Branding & Manufacturing',
        description: 'Creative production and specialist equipment',
        slug: 'branding-manufacturing',
    },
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

            <div className="absolute inset-0 -z-20 bg-[#07111f]/70" />
            <div className="absolute inset-0 -z-20 bg-linear-to-r from-[#081321] via-[#081321]/90 to-[#081321]/45" />
            <div className="absolute inset-0 -z-20 bg-linear-to-t from-[#081321] via-transparent to-[#081321]/25" />

            <div className="mx-auto grid min-h-155 max-w-7xl items-center gap-12 px-5 pb-14 pt-32 sm:px-8 lg:min-h-170 lg:grid-cols-[1fr_370px] lg:gap-16 lg:px-8">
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

                    <p className="mt-7 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
                        An integrated safety, security and resilience partner
                        helping organisations operate securely, safely and
                        confidently across physical, digital and operational
                        environments.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link
                            to="/services"
                            className="inline-flex min-h-12 items-center gap-3 bg-brand-gold px-6 text-xs font-bold text-brand-navy transition-colors hover:bg-amber-300"
                        >
                            Explore our capabilities
                            <ArrowRight size={16} />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex min-h-12 items-center gap-3 border border-white/35 px-6 text-xs font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                        >
                            Talk to our team
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5">
                        {[
                            'Safety',
                            'Security',
                            'Technology',
                            'Resilience',
                        ].map((item, index) => (
                            <span
                                key={item}
                                className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-300"
                            >
                                {item}
                                {index !== 3 && (
                                    <span className="text-brand-gold">/</span>
                                )}
                            </span>
                        ))}
                    </div>
                </div>

                <aside className="relative border border-white/15 bg-[#081321]/80 p-6 backdrop-blur-md sm:p-7">
                    <div className="mb-6 flex items-start justify-between gap-4">
                        <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                One integrated partner
                            </p>
                            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight">
                                What we do
                            </h2>
                            <p className="mt-2 text-xs leading-5 text-slate-400">
                                Four specialist divisions. One coordinated
                                approach.
                            </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brand-gold/30 text-brand-gold">
                            <ShieldCheck size={20} strokeWidth={1.5} />
                        </div>
                    </div>

                    <div className="divide-y divide-white/10 border-y border-white/10">
                        {divisions.map(({ icon: Icon, number, label, description, slug }) => (
                            <Link
                                key={slug}
                                to={`/services/${slug}`}
                                className="group flex items-center gap-3 py-4"
                            >
                                <span className="w-5 shrink-0 font-mono text-[10px] text-slate-500">
                                    {number}
                                </span>

                                <Icon
                                    size={18}
                                    strokeWidth={1.6}
                                    className="shrink-0 text-brand-gold"
                                />

                                <span className="min-w-0 flex-1">
                                    <span className="block text-xs font-semibold leading-5 text-slate-100 transition-colors group-hover:text-brand-gold">
                                        {label}
                                    </span>
                                    <span className="mt-0.5 block text-[10px] leading-4 text-slate-400">
                                        {description}
                                    </span>
                                </span>

                                <ArrowUpRight
                                    size={14}
                                    className="shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-gold"
                                />
                            </Link>
                        ))}
                    </div>

                    <Link
                        to="/services"
                        className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold transition-colors hover:text-amber-300"
                    >
                        Discover our divisions
                        <ArrowRight size={14} />
                    </Link>
                </aside>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-gold/50 to-transparent" />
        </section>
    )
}
