
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Check,
    ShieldCheck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function ServiceDetail() {
    const { slug } = useParams()
    const service = services.find((item) => item.slug === slug)

    if (!service) {
        return (
            <>
                <PageMeta
                    title="Service not found | Tribus TSG"
                    description="The requested service page could not be found."
                    path="/services"
                    noindex
                />

                <main
                    id="main-content"
                    className="flex min-h-[65vh] flex-col items-center justify-center bg-brand-light px-4 pt-24 text-center"
                >
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm sm:h-16 sm:w-16 sm:rounded-2xl">
                        <ShieldCheck size={27} />
                    </span>

                    <h1 className="mt-6 font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
                        Service not found
                    </h1>

                    <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                        The requested service page may have moved or the
                        address may be incorrect.
                    </p>

                    <Link
                        to="/services"
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-6 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
                    >
                        <ArrowLeft size={16} />
                        Browse services
                    </Link>
                </main>
            </>
        )
    }

    const relatedServices = services
        .filter((item) => item.slug !== service.slug)
        .slice(0, 3)

    const enquiryLink = `/contact?service=${encodeURIComponent(service.title)}`

    return (
        <>
            <PageMeta
                title={`${service.title} | Tribus TSG`}
                description={service.description}
                path={`/services/${service.slug}`}
            />

            <main id="main-content" className="min-w-0 overflow-hidden bg-white text-slate-900">
                {/* Hero */}
                <PageHero
                    eyebrow={`Service ${service.number}`}
                    title={service.title}
                    description={service.description}
                    image={service.image}
                    imageAlt={service.imageAlt}
                    imageLabel={service.subtitle}
                >
                    <Link
                        to="/services"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
                    >
                        <ArrowLeft size={16} />
                        All services
                    </Link>

                    <Link
                        to={enquiryLink}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-5 py-3.5 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                    >
                        Enquire about this service
                        <ArrowUpRight size={16} />
                    </Link>
                </PageHero>

                {/* Service overview */}
                <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
                    <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-amber-50/70 blur-3xl" />

                    <div className="relative mx-auto grid w-full max-w-7xl gap-9 md:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
                        {/* Introduction */}
                        <div className="flex min-w-0 flex-col items-start">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 shrink-0 bg-amber-600" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700 sm:text-[11px] sm:tracking-[0.22em]">
                                    Service overview
                                </p>
                            </div>

                            <h2 className="mt-5 max-w-lg break-words font-heading text-3xl font-bold leading-tight tracking-tight text-[#101c30] sm:mt-6 sm:text-4xl">
                                {service.subtitle}
                            </h2>

                            <p className="mt-5 max-w-lg text-[13px] leading-7 text-slate-600 sm:mt-6 sm:text-sm sm:leading-8">
                                {service.description}
                            </p>

                            <div className="mt-6 flex items-start gap-3 border-l-2 border-amber-500 py-1 pl-4 sm:mt-7 sm:gap-4 sm:pl-5">
                                <ShieldCheck
                                    size={21}
                                    className="mt-1 shrink-0 text-amber-700"
                                />

                                <p className="text-[13px] font-medium leading-7 text-slate-800 sm:text-sm">
                                    {service.benefit}
                                </p>
                            </div>

                            <Link
                                to={enquiryLink}
                                className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#101c30] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-slate-800 sm:mt-9 sm:w-auto sm:px-6 sm:py-4"
                            >
                                Discuss your requirements
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        {/* Areas of focus */}
                        <div className="relative min-w-0 overflow-hidden rounded-xl border border-slate-200/80 bg-[#f8f9fb] p-5 sm:rounded-2xl sm:p-7 lg:p-9">
                            <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-amber-100/50 sm:h-32 sm:w-32" />

                            <div className="relative">
                                <div className="flex items-center justify-between gap-3 sm:gap-4">
                                    <div className="min-w-0">
                                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-amber-700 sm:text-[10px] sm:tracking-[0.2em]">
                                            What we deliver
                                        </p>

                                        <h2 className="mt-2 font-heading text-xl font-bold text-[#101c30] sm:text-2xl">
                                            Areas of focus
                                        </h2>
                                    </div>

                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101c30] text-amber-400 sm:h-11 sm:w-11 sm:rounded-xl">
                                        <Check size={20} />
                                    </span>
                                </div>

                                <div className="mt-6 divide-y divide-slate-200 sm:mt-7">
                                    {service.details.map((detail, index) => (
                                        <div
                                            key={detail}
                                            className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0 sm:gap-4 sm:py-4"
                                        >
                                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[10px] font-bold text-amber-700 shadow-sm ring-1 ring-slate-200/80">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>

                                            <p className="min-w-0 pt-1 text-[13px] leading-6 text-slate-700 sm:text-sm">
                                                {detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related services */}
                <section className="relative overflow-hidden bg-[#f4f6f8] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
                    <div className="mx-auto w-full max-w-7xl">
                        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
                            <div className="min-w-0">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 shrink-0 bg-amber-600" />
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700 sm:text-[11px] sm:tracking-[0.22em]">
                                        Explore the portfolio
                                    </p>
                                </div>

                                <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#101c30] sm:text-3xl lg:text-4xl">
                                    Related services
                                </h2>

                                <p className="mt-3 max-w-xl text-[13px] leading-7 text-slate-600 sm:text-sm">
                                    Discover how our other specialist divisions
                                    complement this capability through one
                                    integrated approach.
                                </p>
                            </div>

                            <Link
                                to="/services"
                                className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-bold text-[#101c30] transition hover:text-amber-700"
                            >
                                View all divisions
                                <ArrowRight size={17} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
                            {relatedServices.map((related) => (
                                <ServiceCard
                                    key={related.slug}
                                    service={related}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Enquiry CTA */}
                <section className="relative overflow-hidden bg-[#101c30] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
                    <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />

                    <div className="pointer-events-none absolute -right-5 -top-16 h-48 w-48 rounded-full border border-amber-400/10 sm:h-64 sm:w-64" />

                    <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
                        <div className="max-w-2xl">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 sm:text-[11px] sm:tracking-[0.22em]">
                                Work with Tribus
                            </p>

                            <h2 className="mt-4 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                                Let's discuss how we can support your
                                organisation.
                            </h2>

                            <p className="mt-4 max-w-xl text-[13px] leading-7 text-slate-300 sm:text-sm">
                                Talk to our team about your operational
                                requirements and how this division can
                                contribute to your organisation's needs.
                            </p>
                        </div>

                        <Link
                            to={enquiryLink}
                            className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300 sm:w-fit"
                        >
                            Make an enquiry
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
