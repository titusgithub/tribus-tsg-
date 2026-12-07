
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Footer from './components/Footer'

import About from './pages/About'
import ServicesPage from './pages/ServicesPage'
import ServiceDetail from './pages/ServiceDetail'

function Home() {
  const steps = [
    {
      number: '01',
      title: 'Understand',
      description: 'Listen to organisational needs and priorities.',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'Identify practical solutions and a clear way forward.',
    },
    {
      number: '03',
      title: 'Deliver',
      description: 'Put agreed solutions into action.',
    },
    {
      number: '04',
      title: 'Improve',
      description: 'Review outcomes and identify opportunities to improve.',
    },
  ]

  return (
    <>
      <Hero />

      {/* Company Introduction */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-amber-500" />
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                Who we are
              </p>
            </div>

            <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
              More than a service provider.
              <span className="block text-slate-400">
                A partner in progress.
              </span>
            </h2>
            <div className="mt-7 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-sm font-extrabold text-amber-700">
                4
              </span>
              <p className="max-w-[190px] text-xs font-semibold leading-5 text-slate-500">
                Connected areas of expertise
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-slate-600">
              Tribus TSG is a social enterprise dedicated to fostering
              sustainable value. We bring people, expertise and practical
              solutions together to support organisations and the communities
              they serve.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5 border-y border-slate-200 py-6">
              <div className="border-l-2 border-brand-gold pl-4">
                <p className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                  585,520
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Lives impacted
                </p>
              </div>
              <div className="border-l-2 border-brand-gold pl-4">
                <p className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                  1M+
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Young people to empower by 2030
                </p>
              </div>
            </div>

            <a
              href={`${import.meta.env.BASE_URL}about`}
              className="group mt-5 inline-flex w-fit items-center gap-2 border-b border-amber-500 pb-2 text-sm font-bold text-slate-950 transition hover:text-amber-700"
            >
              Discover Tribus
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <Services />

      {/* Our Approach */}
      <section id="approach" className="bg-[#f3f5f8] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
              Our approach
            </p>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
              Understand the need.
              <span className="block text-slate-400">
                Deliver the solution.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              We believe effective solutions begin with understanding.
              Our approach centres on listening, identifying priorities
              and working towards practical outcomes.
            </p>
          </div>

          <div className="grid gap-4 pt-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(16,28,50,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(16,28,50,0.08)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-[11px] font-bold tracking-widest text-amber-700">
                  {step.number}
                </span>

                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section
        id="contact"
        className="relative overflow-hidden bg-brand-navy py-16 text-white lg:py-20"
      >
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-brand-gold/20" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-7 px-5 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
              Let's work together
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              Have a project in mind? Let's talk.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-300">
              Connect with our team to discuss your organisation's needs
              and explore possible solutions.
            </p>
          </div>

          <a
            href="mailto:info@tribus-tsg.com"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-md bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy transition hover:bg-amber-300"
          >
            Get in touch
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Navbar />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* About page */}
        <Route path="/about" element={<About />} />

        {/* All services */}
        <Route path="/services" element={<ServicesPage />} />

        {/* Individual service pages */}
        <Route
          path="/services/:slug"
          element={<ServiceDetail />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}
