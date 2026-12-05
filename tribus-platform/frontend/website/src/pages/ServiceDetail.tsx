
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { services } from '../data/services'

export default function ServiceDetail() {
    const { slug } = useParams()

    const service = services.find((item) => item.slug === slug)

    if (!service) {
        return (
            <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5F4F0] px-6 text-center">
                <h1 className="text-4xl font-bold text-[#101C32]">
                    Service not found
                </h1>
                <p className="mt-4 text-slate-600">
                    The service page you are looking for does not exist.
                </p>
                <Link
                    to="/services"
                    className="mt-7 inline-flex items-center gap-2 bg-[#101C32] px-6 py-3 text-white"
                >
                    <ArrowLeft size={17} />
                    View all services
                </Link>
            </main>
        )
    }

    const Icon = service.icon

    return (
        <main className="overflow-hidden bg-[#F5F4F0] text-[#172238]">
            {/* Hero */}
            <section className="relative flex min-h-[520px] items-end bg-[#101C32] px-6 pb-16 pt-36 text-white lg:min-h-[620px] lg:px-16 lg:pb-20">
                <img
                    src={service.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-35"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#101C32] via-[#101C32]/85 to-[#101C32]/35" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C32]/80 to-transparent" />

                <div className="relative z-10 mx-auto w-full max-w-[1400px]">
                    <Link
                        to="/services"
                        className="mb-12 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-[#D6A64B]"
                    >
                        <ArrowLeft size={16} />
                        All services
                    </Link>

                    <div className="mb-6 flex items-center gap-4">
                        <span className="h-px w-12 bg-[#D6A64B]" />
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A64B]">
                            Service {service.number}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="rounded-xl border border-[#D6A64B]/40 bg-white/10 p-4">
                            <Icon size={30} className="text-[#D6A64B]" />
                        </div>

                        <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
                            {service.subtitle}
                        </p>
                    </div>

                    <h1 className="mt-7 max-w-4xl font-heading text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
                        {service.title}
                    </h1>

                    <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                        {service.description}
                    </p>
                </div>
            </section>

            {/* Service information */}
            <section className="px-6 py-20 lg:px-16 lg:py-28">
                <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#B58A3A]">
                            What we offer
                        </span>

                        <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                            Practical solutions.
                            <span className="block text-[#A9874D]">
                                Meaningful outcomes.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl leading-8 text-[#687386]">
                            {service.description}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-8 shadow-[0_12px_40px_rgba(16,28,50,0.06)] sm:p-10">
                        <h3 className="font-heading text-2xl font-semibold text-[#101C32]">
                            Areas of focus
                        </h3>

                        <div className="mt-7 space-y-5">
                            {service.details.map((detail) => (
                                <div key={detail} className="flex items-start gap-4">
                                    <span className="mt-0.5 rounded-full bg-[#D6A64B]/15 p-1.5">
                                        <Check size={15} className="text-[#A9874D]" />
                                    </span>
                                    <p className="text-sm leading-6 text-slate-600">
                                        {detail}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <a
                            href={`mailto:info@tribus-tsg.com?subject=${encodeURIComponent(
                                `Enquiry about ${service.title}`
                            )}`}
                            className="mt-9 inline-flex items-center gap-3 border border-[#101C32] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#101C32] transition hover:bg-[#101C32] hover:text-white"
                        >
                            Enquire about this service
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Other services */}
            <section className="bg-white px-6 py-20 lg:px-16">
                <div className="mx-auto max-w-[1200px]">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#B58A3A]">
                        Explore more
                    </span>

                    <h2 className="mt-4 font-heading text-3xl font-semibold text-[#101C32]">
                        Other services
                    </h2>

                    <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {services
                            .filter((item) => item.slug !== service.slug)
                            .map((item) => (
                                <Link
                                    key={item.slug}
                                    to={`/services/${item.slug}`}
                                    className="group rounded-xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-[#D6A64B] hover:shadow-lg"
                                >
                                    <span className="text-xs font-bold text-[#B58A3A]">
                                        {item.number}
                                    </span>

                                    <h3 className="mt-4 font-heading text-lg font-semibold text-[#101C32]">
                                        {item.title}
                                    </h3>

                                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A9874D]">
                                        Explore
                                        <ArrowRight
                                            size={14}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </span>
                                </Link>
                            ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
