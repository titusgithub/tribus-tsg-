
import {
    ShieldCheck,
    GraduationCap,
    Network,
    Factory,
    ArrowUpRight,
    CheckCircle2,
} from 'lucide-react'

const services = [
    {
        number: '01',
        title: 'Security & Governance',
        subtitle: 'Protection. Preparedness. Accountability.',
        description:
            'Security management, risk awareness and governance-focused solutions that help organisations protect people, assets and business operations.',
        details: [
            'Security management and operational support',
            'Risk awareness and security preparedness',
            'Governance-focused operational solutions',
        ],
        icon: ShieldCheck,
    },
    {
        number: '02',
        title: 'Training & Development',
        subtitle: 'Building skills. Strengthening capability.',
        description:
            'Professional learning and practical training initiatives designed to strengthen employee skills, workplace preparedness and organisational capability.',
        details: [
            'Professional skills development',
            'Workplace learning and training',
            'Practical capability development',
        ],
        icon: GraduationCap,
    },
    {
        number: '03',
        title: 'Technical Services',
        subtitle: 'Technology that supports operations.',
        description:
            'Technology-oriented services and solutions supporting organisational infrastructure, technical environments and operational requirements.',
        details: [
            'Technical infrastructure support',
            'Technology solutions and integration',
            'Operational technical assistance',
        ],
        icon: Network,
    },
    {
        number: '04',
        title: 'Manufacturing',
        subtitle: 'Practical solutions through production.',
        description:
            'Manufacturing capabilities as part of Tribus TSG’s wider portfolio of business solutions, supporting organisational and operational needs.',
        details: [
            'Manufacturing-related business solutions',
            'Production-oriented capabilities',
            'Operational supply support',
        ],
        icon: Factory,
    },
]

export default function ServicesPage() {
    return (
        <main className="overflow-hidden bg-white">

            {/* Page Hero */}
            <section className="relative isolate overflow-hidden bg-brand-navy text-white">
                <div className="absolute inset-0 -z-10 opacity-20">
                    <div className="absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full border border-white/30" />
                    <div className="absolute -right-5 -top-24 h-[370px] w-[370px] rounded-full border border-brand-gold/50" />
                    <div className="absolute bottom-0 left-0 h-1/2 w-full bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                <div className="mx-auto max-w-7xl px-5 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-44">
                    <div className="max-w-3xl">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-[2px] w-10 bg-brand-gold" />
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">
                                What we do
                            </p>
                        </div>

                        <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                            Solutions built
                            <span className="block text-brand-gold">
                                around your needs.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                            Discover the service areas through which Tribus TSG brings
                            people, expertise and practical solutions together to support
                            organisations.
                        </p>

                        <a
                            href="#service-list"
                            className="mt-9 inline-flex items-center gap-3 bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy transition duration-300 hover:-translate-y-1 hover:bg-amber-300"
                        >
                            Explore our services
                            <ArrowUpRight size={18} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="bg-white py-20 lg:py-24">
                <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-center lg:px-8">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                            Our capabilities
                        </p>

                        <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold leading-[1.15] text-brand-navy sm:text-4xl">
                            A connected approach to business solutions.
                        </h2>
                    </div>

                    <p className="text-base leading-8 text-slate-600">
                        Organisations face different operational challenges.
                        Our service portfolio brings together complementary areas
                        of expertise to address a range of business and workplace
                        requirements.
                    </p>
                </div>
            </section>

            {/* Compact Floating Service Cards */}
            <section
                id="service-list"
                className="relative bg-[#f3f5f8] py-20 lg:py-28"
            >
                {/* Background decoration */}
                <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-amber-400/5 blur-3xl" />
                <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-400/5 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-5 lg:px-8">

                    {/* Section Heading */}
                    <div className="mb-12 max-w-2xl">
                        <div className="flex items-center gap-3">
                            <span className="h-[2px] w-9 bg-brand-gold" />
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Service portfolio
                            </p>
                        </div>

                        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
                            What we offer
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-500">
                            Explore our service areas and discover how our capabilities
                            can support your organisation.
                        </p>
                    </div>

                    {/* Two Cards Per Row */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {services.map((service) => {
                            const Icon = service.icon

                            return (
                                <article
                                    key={service.number}
                                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_rgba(16,28,50,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_18px_42px_rgba(16,28,50,0.10)] sm:p-8"
                                >
                                    {/* Top accent */}
                                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-brand-gold to-brand-gold/0 opacity-70" />

                                    {/* Card Header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f5f8] text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                                            <Icon size={22} strokeWidth={1.7} />
                                        </div>

                                        <span className="font-heading text-3xl font-bold tracking-tight text-slate-100 transition-colors group-hover:text-amber-100">
                                            {service.number}
                                        </span>
                                    </div>

                                    {/* Card Content */}
                                    <div className="mt-5">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">
                                            {service.subtitle}
                                        </p>

                                        <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-brand-navy">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-600">
                                            {service.description}
                                        </p>
                                    </div>

                                    {/* Service Areas */}
                                    <div className="mt-6 border-t border-slate-100 pt-5">
                                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                            Service areas
                                        </p>

                                        <ul className="space-y-2">
                                            {service.details.map((detail) => (
                                                <li
                                                    key={detail}
                                                    className="flex items-start gap-2.5 text-[13px] leading-6 text-slate-600"
                                                >
                                                    <CheckCircle2
                                                        size={15}
                                                        className="mt-0.5 shrink-0 text-amber-500"
                                                    />
                                                    <span>{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Enquiry Link */}
                                    <div className="mt-5">
                                        <a
                                            href={`mailto:info@tribus-tsg.com?subject=${encodeURIComponent(`Enquiry: ${service.title}`)}`}
                                            className="inline-flex items-center gap-2 rounded-md bg-[#f3f5f8] px-4 py-3 text-xs font-bold text-brand-navy transition-all duration-300 hover:gap-3 hover:bg-brand-navy hover:text-white"
                                        >
                                            Make an enquiry
                                            <ArrowUpRight size={15} />
                                        </a>
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className="relative overflow-hidden bg-brand-navy py-16 text-white lg:py-20">
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-brand-gold/20" />

                <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                            Let's work together
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                            Looking for the right solution for your organisation?
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-300">
                            Get in touch with Tribus TSG to discuss your requirements.
                        </p>
                    </div>

                    <a
                        href={`${import.meta.env.BASE_URL}#contact`}
                        className="inline-flex w-fit shrink-0 items-center justify-center gap-3 bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy transition duration-300 hover:-translate-y-1 hover:bg-amber-300"
                    >
                        Contact our team
                        <ArrowUpRight size={18} />
                    </a>
                </div>
            </section>
        </main>
    )
}
