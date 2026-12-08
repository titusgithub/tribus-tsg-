import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import Services from './components/Services'
import Footer from './components/Footer'
import PageMeta from './components/PageMeta'

import About from './pages/About'
import Contact from './pages/Contact'
import ServicesPage from './pages/ServicesPage'
import ServiceDetail from './pages/ServiceDetail'

const approachSteps = [
    {
        number: '01',
        title: 'Understand',
        description: 'Clarify the organisation’s requirements and priorities.',
    },
    {
        number: '02',
        title: 'Plan',
        description: 'Shape a suitable system, service, training or product.',
    },
    {
        number: '03',
        title: 'Deliver',
        description:
            'Implement technology, provide training, or develop branded products.',
    },
    {
        number: '04',
        title: 'Support',
        description:
            'Provide maintenance, technical support or follow-up suited to the service.',
    },
]

const whyTribusPoints = [
    'Security systems, integration and maintenance',
    'Networking, ICT infrastructure and technical support',
    'IT and security consulting and assessments',
    'Specialist safety and preparedness training',
    'Branding, signage and promotional materials',
    'Manufacturing of specialist gear and products',
]

const portfolioHighlights = [
    'CCTV & access control',
    'Networks & ICT infrastructure',
    'Consultancy & assessments',
    'Specialist training',
    'Branding & signage',
    'Manufacturing & specialist gear',
]

function Home() {
    return (
        <>
            <PageMeta
                title="Tribus TSG | Security, ICT, Training & Manufacturing"
                description="Explore Tribus TSG security systems, networking and ICT support, consulting, specialist training, branding and manufacturing services."
                path="/"
            />
            <main id="main-content">
                <Hero />

                <section
                    id="about"
                    className="relative overflow-hidden bg-white py-20 lg:py-28"
                >
                    <div className="pointer-events-none absolute -right-36 -top-32 h-80 w-80 rounded-full border border-slate-100" />
                    <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Who we are
                            </p>
                            <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
                                A social enterprise fostering sustainable value.
                            </h2>
                            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                                Tribus TSG brings together security and ICT systems,
                                consultancy, specialist training, branding and
                                manufacturing to support organisations and the
                                communities they serve.
                            </p>
                            <Link
                                to="/about"
                                className="group mt-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:border-amber-400 hover:text-amber-700"
                            >
                                About Tribus TSG
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>

                        <div className="flex flex-col justify-center rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-lg shadow-slate-900/5 sm:p-8">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                    <p className="font-heading text-3xl font-bold tracking-tight text-brand-navy">
                                        585,520
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        Lives impacted, as reported by Tribus TSG.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                    <p className="font-heading text-3xl font-bold tracking-tight text-brand-navy">
                                        1 million+
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        Young people the organisation aims to empower by
                                        2030.
                                    </p>
                                </div>
                            </div>
                            <p className="mt-5 text-xs leading-5 text-slate-500">
                                Figures and target published on the official Tribus TSG
                                website.
                            </p>
                        </div>
                    </div>
                </section>

                <Services />

                <section className="bg-white py-20 lg:py-28">
                    <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
                        <div className="max-w-lg">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Why Tribus TSG
                            </p>
                            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                                Capability across systems, skills and products.
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-slate-600">
                                Tribus TSG’s portfolio spans technical systems,
                                specialist learning and manufactured or branded
                                products, shaped around organisational needs.
                            </p>
                        </div>

                        <ul className="grid gap-3 sm:grid-cols-2">
                            {whyTribusPoints.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-700 shadow-sm"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700">
                                        <Check size={17} />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="bg-brand-navy py-16 text-white lg:py-20">
                    <div className="mx-auto max-w-7xl px-5 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                Across the portfolio
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                                Services spanning systems, skills and production.
                            </h2>
                        </div>
                        <ul className="mt-9 flex flex-wrap gap-3">
                            {portfolioHighlights.map((item) => (
                                <li
                                    key={item}
                                    className="rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-200"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="approach" className="bg-[#f3f5f8] py-20 lg:py-28">
                    <div className="mx-auto max-w-7xl px-5 lg:px-8">
                        <div className="mb-10 max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                                Our approach
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                                From first discussion to delivery and support.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Depending on the need, work can connect assessment and
                                planning with implementation, learning, production and
                                ongoing support.
                            </p>
                        </div>
                        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {approachSteps.map((step) => (
                                <li
                                    key={step.number}
                                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-xs font-bold tracking-[0.16em] text-amber-700">
                                        {step.number}
                                    </span>
                                    <h3 className="mt-4 font-heading text-lg font-bold text-slate-950">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        {step.description}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <Partners />

                <section className="bg-[#f3f5f8] px-5 py-16 lg:py-20">
                    <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-3xl bg-brand-navy p-7 text-white shadow-xl shadow-brand-navy/10 md:flex-row md:items-center md:justify-between md:p-12">
                        <div className="max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                Start a conversation
                            </p>
                            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                                Have a service, product or project in mind?
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                Share your requirements with Tribus TSG through its
                                official enquiry form.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy shadow-lg shadow-brand-gold/10 transition hover:-translate-y-0.5 hover:bg-amber-300"
                        >
                            Contact Tribus TSG
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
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
                className="sr-only z-[60] bg-brand-gold px-4 py-3 font-bold text-brand-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
                Skip to content
            </a>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route
                    path="/services/security-governance"
                    element={<Navigate to="/services/security-systems" replace />}
                />
                <Route
                    path="/services/technical-services"
                    element={
                        <Navigate to="/services/ict-infrastructure-support" replace />
                    }
                />
                <Route
                    path="/services/training-development"
                    element={<Navigate to="/services/edtech-training" replace />}
                />
                <Route
                    path="/services/manufacturing"
                    element={
                        <Navigate to="/services/branding-manufacturing" replace />
                    }
                />
                <Route
                    path="/services/facilities-hr"
                    element={<Navigate to="/services" replace />}
                />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}
