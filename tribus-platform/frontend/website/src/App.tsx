
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import {
    ArrowRight,
    ArrowUpRight,
    ShieldCheck,
    Network,
    Activity,
    Users,
    CheckCircle2,
} from 'lucide-react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import Footer from './components/Footer'
import PageMeta from './components/PageMeta'

import { services } from './data/services'

import About from './pages/About'
import Careers from './pages/Careers'
import CareerDetail from './pages/CareerDetail'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import News from './pages/News'
import NewsArticle from './pages/NewsArticle'
import ServicesPage from './pages/ServicesPage'
import ServiceDetail from './pages/ServiceDetail'

function Home() {
    return (
        <>
            <PageMeta
                title="Tribus TSG | Integrated Safety, Security & Resilience"
                description="Tribus is an integrated safety, security and resilience partner for organisations operating in high-risk and regulated environments. Discover our specialist training, integrated technologies, facilities management, HR, branding and manufacturing capabilities."
                path="/"
            />

            <main id="main-content">
                <Hero />

                {/* Who we are */}
                <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-8">
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                                    Who we are
                                </p>
                            </div>

                            <h2 className="max-w-2xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                An integrated partner for
                                <span className="block text-amber-700">
                                    safety, security and resilience.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                                Tribus is an integrated safety, security and
                                resilience partner for organisations operating
                                in high-risk and regulated environments,
                                powered by trusted people, specialist expertise
                                and coordinated delivery.
                            </p>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                                We help organisations operate securely, safely
                                and compliantly across physical, digital and
                                operational environments.
                            </p>

                            <Link
                                to="/about"
                                className="group mt-8 inline-flex items-center gap-3 border-b border-brand-gold pb-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-navy transition-colors hover:text-amber-700"
                            >
                                Discover Tribus
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>

                        <div className="relative">
                            <div className="absolute -right-3 -top-3 h-24 w-24 border-r-2 border-t-2 border-brand-gold/70" />

                            <div className="relative grid grid-cols-2 gap-px bg-slate-200 p-px">
                                <div className="bg-brand-navy p-6 text-white sm:p-8">
                                    <ShieldCheck
                                        size={27}
                                        className="text-brand-gold"
                                        strokeWidth={1.5}
                                    />
                                    <h3 className="mt-8 font-heading text-lg font-bold">
                                        Protection
                                    </h3>
                                    <p className="mt-2 text-xs leading-6 text-slate-300">
                                        Protecting life, property, assets and
                                        information.
                                    </p>
                                </div>

                                <div className="bg-white p-6 sm:p-8">
                                    <Network
                                        size={27}
                                        className="text-amber-700"
                                        strokeWidth={1.5}
                                    />
                                    <h3 className="mt-8 font-heading text-lg font-bold text-brand-navy">
                                        Integration
                                    </h3>
                                    <p className="mt-2 text-xs leading-6 text-slate-600">
                                        Bringing specialist capabilities
                                        together through one coordinated model.
                                    </p>
                                </div>

                                <div className="bg-white p-6 sm:p-8">
                                    <Activity
                                        size={27}
                                        className="text-amber-700"
                                        strokeWidth={1.5}
                                    />
                                    <h3 className="mt-8 font-heading text-lg font-bold text-brand-navy">
                                        Readiness
                                    </h3>
                                    <p className="mt-2 text-xs leading-6 text-slate-600">
                                        Strengthening operational preparedness
                                        and continuity.
                                    </p>
                                </div>

                                <div className="bg-slate-100 p-6 sm:p-8">
                                    <Users
                                        size={27}
                                        className="text-brand-navy"
                                        strokeWidth={1.5}
                                    />
                                    <h3 className="mt-8 font-heading text-lg font-bold text-brand-navy">
                                        People
                                    </h3>
                                    <p className="mt-2 text-xs leading-6 text-slate-600">
                                        Powered by trusted people and
                                        professional expertise.
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -bottom-3 -left-3 h-20 w-20 border-b-2 border-l-2 border-brand-gold/70" />
                        </div>
                    </div>
                </section>

                {/* The challenge we solve */}
                <section className="bg-slate-50 py-16 sm:py-20">
                    <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20 lg:px-8">
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                                    The Tribus approach
                                </p>
                            </div>

                            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                                Critical capabilities.
                                <span className="block text-slate-400">
                                    One integrated model.
                                </span>
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                Organisations operating in high-risk and
                                regulated environments face growing pressure
                                to manage safety, security, compliance and
                                resilience. Yet many still rely on fragmented
                                providers across critical functions.
                            </p>

                            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                                This creates gaps in coordination,
                                accountability and readiness. Tribus addresses
                                this challenge by bringing specialist
                                capabilities together through one integrated
                                model, helping clients reduce complexity,
                                strengthen compliance and operate with
                                confidence.
                            </p>

                            <div className="mt-7 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                                {[
                                    'Coordinated specialist capabilities',
                                    'Practical risk and compliance support',
                                    'Connected physical and digital solutions',
                                    'Stronger organisational readiness',
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2
                                            size={18}
                                            className="mt-0.5 shrink-0 text-amber-700"
                                        />
                                        <p className="text-xs font-semibold leading-6 text-brand-navy">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Official service divisions */}
                <section className="bg-white py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-5 lg:px-8">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-9 bg-brand-gold" />
                                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                                        Our capabilities
                                    </p>
                                </div>

                                <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                    What we do.
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                                    Four connected service divisions,
                                    bringing together people, expertise,
                                    technology and production to meet
                                    organisational needs.
                                </p>
                            </div>

                            <Link
                                to="/services"
                                className="group inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:text-amber-700"
                            >
                                Explore all services
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>

                        <div className="mt-12 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
                            {services.map((service) => {
                                const Icon = service.icon

                                return (
                                    <Link
                                        key={service.slug}
                                        to={`/services/${service.slug}`}
                                        className="group flex min-h-[260px] flex-col bg-white p-7 transition-colors duration-300 hover:bg-slate-50 sm:p-9"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-heading text-sm font-bold tracking-widest text-amber-700">
                                                {service.number}
                                            </span>

                                            <Icon
                                                size={27}
                                                strokeWidth={1.5}
                                                className="text-brand-navy transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-amber-700"
                                            />
                                        </div>

                                        <h3 className="mt-8 max-w-sm font-heading text-xl font-bold leading-snug text-brand-navy sm:text-2xl">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">
                                            {service.description}
                                        </p>

                                        <div className="mt-auto flex items-center gap-2 pt-7 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">
                                            Explore division
                                            <ArrowUpRight
                                                size={14}
                                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Our values */}
                <section className="bg-brand-navy py-16 text-white sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-5 lg:px-8">
                        <div className="max-w-2xl">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-brand-gold" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                    What guides us
                                </p>
                            </div>

                            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                                The values behind our work.
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                Our people and principles shape how we work,
                                how we make decisions and how we deliver for
                                our clients.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-0 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-5">
                            {[
                                {
                                    number: '01',
                                    title: 'Trust',
                                    description:
                                        'We earn trust through discretion, reliability, professionalism and consistent delivery.',
                                },
                                {
                                    number: '02',
                                    title: 'Resilience',
                                    description:
                                        'We strengthen readiness, continuity and confidence in complex environments.',
                                },
                                {
                                    number: '03',
                                    title: 'Integration',
                                    description:
                                        'We bring together people, specialist expertise, technology and equipment.',
                                },
                                {
                                    number: '04',
                                    title: 'Client Commitment',
                                    description:
                                        'We anticipate needs and develop practical solutions that deliver lasting value.',
                                },
                                {
                                    number: '05',
                                    title: 'Excellence',
                                    description:
                                        'We pursue high standards, accountability and continuous improvement.',
                                },
                            ].map((value) => (
                                <div
                                    key={value.number}
                                    className="border-b border-white/15 py-7 sm:px-5 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0"
                                >
                                    <span className="font-heading text-sm font-bold tracking-widest text-brand-gold">
                                        {value.number}
                                    </span>

                                    <h3 className="mt-5 text-sm font-bold">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-slate-400">
                                        {value.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <Link
                                to="/about"
                                className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-brand-gold transition-colors hover:text-white"
                            >
                                Learn more about Tribus
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Partners */}
                <Partners />

                {/* Contact CTA */}
                <section className="bg-white px-5 py-16 sm:py-20 lg:px-8">
                    <div className="relative mx-auto max-w-7xl overflow-hidden bg-brand-navy px-7 py-10 text-white sm:px-12 sm:py-14 lg:px-16">
                        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -right-5 -top-9 h-52 w-52 rounded-full border border-brand-gold/20" />

                        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                            <div className="max-w-2xl">
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                    Let's work together
                                </p>

                                <h2 className="mt-4 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                                    Protect what matters most.
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                                    From specialist training and integrated
                                    technologies to facilities management,
                                    HR services, branding and manufacturing,
                                    let's discuss how Tribus can support
                                    your organisation.
                                </p>
                            </div>

                            <Link
                                to="/contact"
                                className="group inline-flex w-fit shrink-0 items-center gap-4 bg-brand-gold px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-amber-300"
                            >
                                Talk to our team
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

function NotFound() {
    return (
        <>
            <PageMeta
                title="Page not found | Tribus TSG"
                description="The requested page could not be found."
                path="/404"
                noindex
            />

            <main
                id="main-content"
                className="flex min-h-[65vh] flex-col items-center justify-center px-5 pt-24 text-center"
            >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                    404
                </p>

                <h1 className="mt-3 font-heading text-4xl font-bold text-brand-navy">
                    Page not found
                </h1>

                <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                    The page may have moved or the address may be incorrect.
                </p>

                <Link
                    to="/"
                    className="mt-7 inline-flex items-center gap-2 bg-brand-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                >
                    Return home
                    <ArrowRight size={16} />
                </Link>
            </main>
        </>
    )
}

export default function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <a
                href="#main-content"
                className="sr-only z-60 bg-brand-gold px-4 py-3 font-bold text-brand-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
                Skip to content
            </a>

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/news" element={<News />} />
                <Route path="/news/:slug" element={<NewsArticle />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/careers/:slug" element={<CareerDetail />} />
                <Route path="/services" element={<ServicesPage />} />

                {/* Legacy service URLs */}
                <Route
                    path="/services/security-governance"
                    element={
                        <Navigate
                            to="/services/integrated-technologies-solutions"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/security-systems"
                    element={
                        <Navigate
                            to="/services/integrated-technologies-solutions"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/technical-services"
                    element={
                        <Navigate
                            to="/services/integrated-technologies-solutions"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/ict-infrastructure-support"
                    element={
                        <Navigate
                            to="/services/integrated-technologies-solutions"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/it-consulting"
                    element={
                        <Navigate
                            to="/services/integrated-technologies-solutions"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/training-development"
                    element={
                        <Navigate
                            to="/services/edtech-training"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/manufacturing"
                    element={
                        <Navigate
                            to="/services/branding-manufacturing"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/facilities-hr"
                    element={
                        <Navigate
                            to="/services/facilities-management-hr-services"
                            replace
                        />
                    }
                />
                <Route
                    path="/services/security-guarding"
                    element={
                        <Navigate
                            to="/services/facilities-management-hr-services"
                            replace
                        />
                    }
                />

                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="*" element={<NotFound />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    )
}
