
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import Services from './components/Services'
import Footer from './components/Footer'
import PageMeta from './components/PageMeta'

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
                title="Tribus TSG | Security, ICT, Training & Manufacturing"
                description="Tribus TSG delivers integrated security, ICT, facilities, specialist training, branding and manufacturing solutions."
                path="/"
            />

            <main id="main-content">
                {/* 1. Hero */}
                <Hero />

                {/* 2. About */}
                <section
                    id="about"
                    className="bg-white py-12 sm:py-14 lg:py-16"
                >
                    <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">

                        <div>
                            <div className="mb-3 flex items-center gap-3">
                                <span className="h-px w-8 bg-brand-gold" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                    About Tribus TSG
                                </p>
                            </div>

                            <h2 className="max-w-xl font-heading text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
                                A social enterprise fostering sustainable value.
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                                Tribus TSG brings together technical expertise,
                                security solutions, specialist training and
                                manufacturing to support organisations and
                                the communities they serve.
                            </p>

                            <Link
                                to="/about"
                                className="group mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:text-amber-700"
                            >
                                Discover Tribus
                                <ArrowUpRight
                                    size={15}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 border border-slate-200 bg-slate-50">
                            <div className="p-5 sm:p-7">
                                <p className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                                    585,520
                                </p>
                                <p className="mt-2 text-xs leading-5 text-slate-600">
                                    Lives impacted, as reported by Tribus TSG.
                                </p>
                            </div>

                            <div className="border-l border-slate-200 p-5 sm:p-7">
                                <p className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                                    1M+
                                </p>
                                <p className="mt-2 text-xs leading-5 text-slate-600">
                                    Young people targeted for empowerment by 2030.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Services */}
                <Services />

                {/* 4. Partners */}
                <Partners />

                {/* 5. Contact */}
                <section className="bg-slate-100 px-5 py-10 sm:py-12 lg:px-8">
                    <div className="mx-auto flex max-w-7xl flex-col gap-5 bg-brand-navy p-6 text-white sm:p-9 md:flex-row md:items-center md:justify-between">

                        <div className="max-w-2xl">
                            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                                Work with us
                            </p>

                            <h2 className="mt-2 font-heading text-xl font-bold leading-tight sm:text-2xl">
                                Let's discuss your next project.
                            </h2>

                            <p className="mt-2 text-xs leading-6 text-slate-300">
                                Tell us what your organisation needs.
                                Our team is ready to explore the right solution.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="group inline-flex w-fit shrink-0 items-center gap-3 bg-brand-gold px-5 py-3 text-xs font-bold text-brand-navy transition-colors hover:bg-amber-300"
                        >
                            Contact our team
                            <ArrowRight
                                size={15}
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
