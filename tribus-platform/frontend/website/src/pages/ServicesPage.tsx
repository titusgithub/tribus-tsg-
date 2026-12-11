import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function ServicesPage() {
    return (
        <>
            <PageMeta
                title="Services | Tribus TSG"
                description="Explore Tribus TSG man-guarding, facilities management, corporate cleaning, security systems, ICT infrastructure, IT consulting, specialist training and branding services."
                path="/services"
            />
            <main id="main-content" className="bg-white">
                <PageHero
                    eyebrow="What we do"
                    title="Technology and security for connected organisations."
                    description="Explore Tribus TSG services across man-guarding, facilities management, corporate cleaning, security systems, ICT infrastructure, consulting, specialist training and branding."
                    image={`${import.meta.env.BASE_URL}images/security-systems.jpg`}
                    imageAlt="Tribus technician installing a security camera"
                    imageLabel="Practical capability across six service areas"
                >
                    <a
                        href="#service-list"
                        className="inline-flex items-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
                    >
                        Browse services
                        <ArrowRight size={17} />
                    </a>
                </PageHero>

                <section
                    id="service-list"
                    className="bg-brand-light px-5 py-16 lg:px-8 lg:py-24"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Service portfolio
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                                Solutions and specialist capabilities
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Select a service to see its scope and areas of focus.
                            </p>
                        </div>
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {services.map((service) => (
                                <ServiceCard key={service.slug} service={service} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white px-5 py-16 lg:px-8 lg:py-20">
                    <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:flex-row md:items-center md:justify-between md:p-10">
                        <div className="max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Have a requirement?
                            </p>
                            <h2 className="mt-3 font-heading text-2xl font-bold text-slate-950 sm:text-3xl">
                                Discuss the right service for your organisation.
                            </h2>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex w-fit items-center gap-3 rounded-xl bg-brand-navy px-6 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
                        >
                            Make an enquiry
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
