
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
      <section id="about" className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-amber-500" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                Who we are
              </p>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              More than a service provider.
              <span className="block text-slate-400">
                A partner in progress.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm leading-7 text-slate-600">
              Tribus TSG brings together people, expertise and practical
              solutions to support organisations and their operations.
              We focus on understanding business needs and delivering
              solutions that create meaningful value.
            </p>

            <a
              href="/about"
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
      <section id="approach" className="bg-slate-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Our approach
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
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

          <div className="grid gap-0 border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-b border-slate-200 py-6 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <span className="text-xs font-bold tracking-widest text-amber-700">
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
        className="relative overflow-hidden bg-amber-500 py-12 lg:py-16"
      >
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-slate-950/10" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-7 px-5 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900/70">
              Let's work together
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Have a project in mind? Let's talk.
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-900/75">
              Connect with our team to discuss your organisation's needs
              and explore possible solutions.
            </p>
          </div>

          <a
            href="mailto:info@tribus-tsg.com"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-sm bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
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
    <BrowserRouter>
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
