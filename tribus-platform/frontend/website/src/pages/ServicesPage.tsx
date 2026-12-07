
import {
    ShieldCheck,
    GraduationCap,
    Network,
    ClipboardCheck,
    Users,
    SearchCheck,
    LockKeyhole,
    ArrowUpRight,
    CheckCircle2,
    Eye,
    FileCheck,
} from 'lucide-react'

const services = [
    {
        number: '01',
        title: 'Security Management Services',
        subtitle: 'People. Protection. Professionalism.',
        description:
            'Tribus TSG provides tailored security management solutions designed around each client’s operational requirements. We source, screen, deploy and supervise security personnel while maintaining service standards, workforce accountability and operational coverage.',
        details: [
            'Manned guarding and deployment of security personnel',
            'Security workforce sourcing and recruitment',
            'Pre-employment screening and background verification',
            'Security staff supervision and performance monitoring',
            'Contract monitoring and operational coordination',
            'Workforce scheduling, absence management and replacement',
            'Provision of uniforms, protective clothing and operational equipment',
            'Continuous staff training and service improvement',
        ],
        icon: ShieldCheck,
    },
    {
        number: '02',
        title: 'Technical Security Services',
        subtitle: 'Technology supporting safer operations.',
        description:
            'Tribus TSG provides technical security consultation and installation services to support the security requirements of organisations. We help clients consider their technical security needs and implement solutions suited to their facilities and operational environments.',
        details: [
            'Technical security consultation',
            'Technical security installations',
            'CCTV surveillance solutions',
            'Security technology implementation',
            'Technical solution planning based on client requirements',
            'Integration of technical security solutions into operational environments',
        ],
        icon: Network,
    },
    {
        number: '03',
        title: 'Cybersecurity Services',
        subtitle: 'Identify risks. Strengthen digital security.',
        description:
            'Our cybersecurity portfolio addresses information security risks through assessment, testing, secure application development, security infrastructure and policy development. These services help organisations identify vulnerabilities and strengthen their digital security posture.',
        details: [
            'Penetration testing services',
            'Vulnerability assessment',
            'Information security audit services',
            'Secure application development and deployment',
            'Cybersecurity training',
            'Next-generation firewall supply and deployment',
            'Cybersecurity policy development',
        ],
        icon: LockKeyhole,
    },
    {
        number: '04',
        title: 'Training & Consultancy',
        subtitle: 'Building skills. Improving preparedness.',
        description:
            'Tribus TSG develops and delivers capacity-building programmes and training resources to prepare employees for security challenges, emergencies and operational responsibilities. Its training and consultancy services support organisations across government, NGO and private-sector environments.',
        details: [
            'Emergency preparedness training',
            'Physical security training',
            'Radio control training',
            'CCTV surveillance training',
            'Response support training',
            'Crisis management and decision-making psychology',
            'Workforce and professional development',
            'Security consultancy and operational guidance',
            'HEAT / SSAFE, SATC and IFAK training programmes',
        ],
        icon: GraduationCap,
    },
    {
        number: '05',
        title: 'Security Audit & Risk Assessment',
        subtitle: 'Understand risks. Make informed decisions.',
        description:
            'We conduct physical inspections and security evaluations to help organisations understand the effectiveness of their existing security arrangements. Assessments consider individual security components as well as the wider facility, providing information that supports better security planning and decision-making.',
        details: [
            'Physical security inspections',
            'Security system and facility evaluations',
            'Physical security risk assessments',
            'Identification of security gaps and areas of concern',
            'Business continuity considerations',
            'Security compliance reviews',
            'Crisis management assessment',
            'Security policy development and implementation support',
            'Recommendations for security management improvements',
        ],
        icon: ClipboardCheck,
    },
]

const deliveryBenefits = [
    {
        icon: Users,
        title: 'Client-focused solutions',
        description:
            'Services tailored to individual client needs, operational requirements and budgets.',
    },
    {
        icon: FileCheck,
        title: 'Structured service delivery',
        description:
            'Clear processes for recruitment, deployment, supervision and service coordination.',
    },
    {
        icon: SearchCheck,
        title: 'Vetting and accountability',
        description:
            'Screening, verification and supervision to support dependable service delivery.',
    },
    {
        icon: Eye,
        title: 'Ongoing oversight',
        description:
            'Monitoring and continuous training to help maintain service standards.',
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

                <div className="mx-auto max-w-7xl px-5 pb-20 pt-40 lg:px-8 lg:pb-28 lg:pt-48">
                    <div className="max-w-3xl">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-[2px] w-10 bg-brand-gold" />
                            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                Our services
                            </p>
                        </div>

                        <h1 className="font-heading text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                            Expertise that
                            <span className="block text-brand-gold">
                                delivers solutions.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                            From security management to
                            technical security, cybersecurity, training and
                            consultancy, Tribus TSG provides solutions designed
                            around the needs of organisations.
                        </p>

                        <a
                            href="#service-list"
                            className="mt-9 inline-flex items-center gap-3 rounded-md bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-amber-300"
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
                            A comprehensive approach to organisational needs.
                        </h2>
                    </div>

                    <p className="text-base leading-8 text-slate-600">
                        Every organisation has different operational,
                        security and workforce requirements. Tribus TSG brings
                        together specialised services to address these needs
                        through tailored solutions, professional expertise
                        and structured service delivery.
                    </p>
                </div>
            </section>

            {/* Detailed Service Cards */}
            <section
                id="service-list"
                className="relative bg-[#f3f5f8] py-20 lg:py-28"
            >
                <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-amber-400/5 blur-3xl" />
                <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-400/5 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-5 lg:px-8">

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
                            Explore our core service areas, the activities
                            within each offering and how they support your
                            organisation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
                        {services.map((service) => {
                            const Icon = service.icon

                            return (
                                <article
                                    key={service.number}
                                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_rgba(16,28,50,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_18px_42px_rgba(16,28,50,0.10)] sm:p-8"
                                >
                                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-brand-gold to-brand-gold/0 opacity-70" />

                                    {/* Card Header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f5f8] text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                                            <Icon size={23} strokeWidth={1.7} />
                                        </div>

                                        <span className="font-heading text-3xl font-bold tracking-tight text-slate-100 transition-colors group-hover:text-amber-100">
                                            {service.number}
                                        </span>
                                    </div>

                                    {/* Card Description */}
                                    <div className="mt-5">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">
                                            {service.subtitle}
                                        </p>

                                        <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-brand-navy">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-600">
                                            {service.description}
                                        </p>
                                    </div>

                                    {/* Detailed Service List */}
                                    <div className="mt-6 flex-1 border-t border-slate-100 pt-5">
                                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                            Services offered
                                        </p>

                                        <ul className="space-y-3">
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

                                    {/* Enquiry */}
                                    <div className="mt-6 border-t border-slate-100 pt-5">
                                        <a
                                            href={`mailto:info@tribus-tsg.com?subject=${encodeURIComponent(`Enquiry: ${service.title}`)}`}
                                            className="inline-flex items-center gap-2 rounded-md bg-[#f3f5f8] px-4 py-3 text-xs font-bold text-brand-navy transition-all duration-300 hover:gap-3 hover:bg-brand-navy hover:text-white"
                                        >
                                            Enquire about this service
                                            <ArrowUpRight size={15} />
                                        </a>
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* How We Deliver */}
            <section className="bg-white py-16 lg:py-20">
                <div className="mx-auto max-w-6xl px-5 lg:px-8">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                            Why work with Tribus
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
                            A structured approach to service delivery.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-500">
                            Our service approach focuses on understanding
                            client requirements, providing suitable
                            resources and maintaining oversight throughout
                            service delivery.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {deliveryBenefits.map((benefit) => {
                            const Icon = benefit.icon

                            return (
                                <div
                                    key={benefit.title}
                                    className="rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-lg"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy text-brand-gold">
                                        <Icon size={20} />
                                    </div>

                                    <h3 className="mt-4 text-sm font-bold text-brand-navy">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-slate-500">
                                        {benefit.description}
                                    </p>
                                </div>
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
                            Speak to our team about your requirements and
                            discover how Tribus TSG can support your
                            organisation.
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
