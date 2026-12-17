import { useState, type FormEvent } from 'react'
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Mail,
    Send,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

import PageMeta from '../components/PageMeta'
import { socialLinks } from '../data/company'
import { services } from '../data/services'

const apiBaseUrl =
    import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''

const WHATSAPP_NUMBER = '254180351333'

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`

const fieldClassName =
    'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-brand-gold focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/15 disabled:cursor-not-allowed disabled:bg-slate-100'

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

// Reusable WhatsApp icon.
function WhatsAppIcon({ size = 21 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M16.02 3C8.85 3 3.02 8.82 3.02 15.98c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.75a13.02 13.02 0 0 0 6.34 1.62h.01c7.16 0 13-5.82 13-12.98 0-3.47-1.35-6.73-3.81-9.18A12.91 12.91 0 0 0 16.02 3Zm0 23.67h-.01c-1.94 0-3.84-.52-5.49-1.5l-.39-.23-3.97 1.04 1.06-3.87-.25-.4a10.77 10.77 0 0 1-1.65-5.73c0-5.93 4.83-10.75 10.76-10.75 2.87 0 5.57 1.12 7.6 3.15a10.68 10.68 0 0 1 3.15 7.6c0 5.93-4.83 10.76-10.76 10.76Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.59-.95-.84-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.15-.15.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68 0 1.58 1.14 3.11 1.3 3.33.16.21 2.24 3.42 5.43 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.3-.21-.62-.37Z" />
        </svg>
    )
}

export default function Contact() {
    const [searchParams] = useSearchParams()
    const requestedService = searchParams.get('service')

    const [selectedService, setSelectedService] = useState(() => {
        return (
            services.find(
                (service) => service.title === requestedService
            )?.title ?? ''
        )
    })

    const [submissionStatus, setSubmissionStatus] =
        useState<SubmissionStatus>('idle')

    const isSubmitting = submissionStatus === 'submitting'

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const form = event.currentTarget
        setSubmissionStatus('submitting')

        try {
            const formData = new FormData(form)

            const response = await fetch(`${apiBaseUrl}/api/public/enquiries`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.get('name'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    service: formData.get('service'),
                    message: formData.get('message'),
                    website: formData.get('_gotcha'),
                }),
            })

            if (!response.ok) {
                throw new Error(
                    `Enquiry submission failed: ${response.status}`
                )
            }

            form.reset()
            setSelectedService('')
            setSubmissionStatus('success')
        } catch (error) {
            console.error('Unable to submit the contact form', error)
            setSubmissionStatus('error')
        }
    }

    return (
        <>
            <PageMeta
                title="Contact Tribus TSG | Make an Enquiry"
                description="Contact Tribus TSG about man-guarding, facilities management, corporate cleaning, security systems, ICT, consultancy and specialist services."
                path="/contact"
            />

            <main id="main-content" className="bg-white">

                {/* Hero section */}
                <section className="relative isolate overflow-hidden bg-brand-navy text-white">
                    <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-72 w-72 rounded-full border border-brand-gold/20" />

                    <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
                        <div className="max-w-3xl">
                            <div className="mb-6 flex items-center gap-3">
                                <span className="h-0.5 w-10 bg-brand-gold" />
                                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                                    Contact Tribus TSG
                                </p>
                            </div>

                            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                Let's start a
                                <span className="text-brand-gold">
                                    {' '}conversation.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                                Whether you need professional services,
                                security solutions, facilities management or
                                technology support, our team is ready to
                                discuss your requirements.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-3">
                                <a
                                    href="#enquiry-form"
                                    className="inline-flex items-center gap-3 rounded-lg bg-brand-gold px-6 py-3.5 text-sm font-bold text-brand-navy transition hover:bg-amber-400"
                                >
                                    Make an enquiry
                                    <ArrowRight size={17} />
                                </a>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Chat with Tribus TSG on WhatsApp"
                                    className="inline-flex items-center gap-3 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-brand-gold hover:text-brand-gold"
                                >
                                    <WhatsAppIcon size={19} />
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>

                        <div className="mt-14 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
                            <div>
                                <p className="text-sm font-semibold text-white">
                                    General enquiries
                                </p>
                                <p className="mt-1 text-sm text-slate-400">
                                    Questions and information
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Service requests
                                </p>
                                <p className="mt-1 text-sm text-slate-400">
                                    Discuss your requirements
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Business partnerships
                                </p>
                                <p className="mt-1 text-sm text-slate-400">
                                    Explore opportunities together
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact section */}
                <section className="bg-[#FAFAF8] px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-16">

                        {/* Enquiry form */}
                        <div
                            id="enquiry-form"
                            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_15px_50px_rgba(16,28,50,0.06)] sm:p-9"
                        >
                            <div className="mb-8">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-brand-gold">
                                        <Mail size={21} />
                                    </span>

                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                                        Enquiry form
                                    </p>
                                </div>

                                <h2 className="mt-5 font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                                    Tell us what you need.
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    Share your details and a brief description
                                    of your enquiry. Our team will review your
                                    submission and follow up.
                                </p>
                            </div>

                            {selectedService && (
                                <div className="mb-7 flex flex-wrap items-center gap-2 rounded-lg border border-brand-gold/40 bg-amber-50 px-4 py-3 text-sm text-brand-navy">
                                    <span className="font-bold">
                                        Selected service:
                                    </span>
                                    <span>{selectedService}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-7">
                                <input
                                    type="hidden"
                                    name="_subject"
                                    value="New enquiry from Tribus TSG website"
                                />

                                {/* Honeypot */}
                                <div className="hidden" aria-hidden="true">
                                    <label htmlFor="website">
                                        Leave this field blank
                                    </label>
                                    <input
                                        id="website"
                                        type="text"
                                        name="_gotcha"
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </div>

                                <fieldset
                                    disabled={isSubmitting}
                                    className="space-y-5"
                                >
                                    <legend className="mb-5 flex items-center gap-3">
                                        <span className="text-xs font-bold text-amber-700">
                                            01
                                        </span>
                                        <span className="font-heading text-base font-bold text-brand-navy">
                                            Your contact information
                                        </span>
                                    </legend>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <label className="block text-sm font-semibold text-slate-700">
                                            Full name
                                            <span className="text-amber-700"> *</span>
                                            <input
                                                className={fieldClassName}
                                                type="text"
                                                name="name"
                                                placeholder="Your full name"
                                                autoComplete="name"
                                                maxLength={100}
                                                required
                                            />
                                        </label>

                                        <label className="block text-sm font-semibold text-slate-700">
                                            Email address
                                            <span className="text-amber-700"> *</span>
                                            <input
                                                className={fieldClassName}
                                                type="email"
                                                name="email"
                                                placeholder="you@example.com"
                                                autoComplete="email"
                                                maxLength={254}
                                                required
                                            />
                                        </label>

                                        <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
                                            Phone number
                                            <input
                                                className={fieldClassName}
                                                type="tel"
                                                name="phone"
                                                placeholder="+254..."
                                                autoComplete="tel"
                                                maxLength={40}
                                            />
                                        </label>
                                    </div>
                                </fieldset>

                                <fieldset
                                    disabled={isSubmitting}
                                    className="space-y-5 border-t border-slate-200 pt-7"
                                >
                                    <legend className="mb-5 flex items-center gap-3">
                                        <span className="text-xs font-bold text-amber-700">
                                            02
                                        </span>
                                        <span className="font-heading text-base font-bold text-brand-navy">
                                            Project details
                                        </span>
                                    </legend>

                                    <label className="block text-sm font-semibold text-slate-700">
                                        Service of interest
                                        <span className="text-amber-700"> *</span>

                                        <select
                                            className={fieldClassName}
                                            name="service"
                                            value={selectedService}
                                            onChange={(event) =>
                                                setSelectedService(event.target.value)
                                            }
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a service
                                            </option>

                                            {services.map((service) => (
                                                <option
                                                    key={service.slug}
                                                    value={service.title}
                                                >
                                                    {service.title}
                                                </option>
                                            ))}

                                            <option value="General enquiry">
                                                General enquiry
                                            </option>
                                        </select>
                                    </label>

                                    <label className="block text-sm font-semibold text-slate-700">
                                        How can we help?
                                        <span className="text-amber-700"> *</span>

                                        <textarea
                                            className={`${fieldClassName} min-h-40 resize-y`}
                                            name="message"
                                            rows={6}
                                            placeholder="Describe your requirements, project or question..."
                                            minLength={10}
                                            maxLength={5000}
                                            required
                                        />
                                    </label>
                                </fieldset>

                                {/* Submission feedback */}
                                {submissionStatus === 'success' && (
                                    <div
                                        role="status"
                                        className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                                    >
                                        <CheckCircle2
                                            size={20}
                                            className="mt-0.5 shrink-0"
                                        />
                                        <p>
                                            <strong>
                                                Enquiry submitted successfully.
                                            </strong>
                                            <br />
                                            Thank you for contacting Tribus TSG.
                                        </p>
                                    </div>
                                )}

                                {submissionStatus === 'error' && (
                                    <div
                                        role="alert"
                                        className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                                    >
                                        We couldn't send your enquiry. Please
                                        check your connection and try again.
                                    </div>
                                )}

                                <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="text-xs text-slate-500">
                                        <span className="text-amber-700">*</span>
                                        {' '}Required fields
                                    </p>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex items-center justify-center gap-3 rounded-lg bg-brand-navy px-7 py-4 text-sm font-bold text-white shadow-md shadow-brand-navy/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting
                                            ? 'Sending enquiry...'
                                            : 'Submit enquiry'}
                                        <Send
                                            size={16}
                                            className="text-brand-gold"
                                        />
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Contact information */}
                        <aside className="space-y-6">

                            {/* WhatsApp card */}
                            <div className="overflow-hidden rounded-2xl bg-brand-navy p-7 text-white shadow-lg shadow-brand-navy/10 sm:p-8">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white">
                                    <WhatsAppIcon size={27} />
                                </div>

                                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                                    Prefer WhatsApp?
                                </p>

                                <h2 className="mt-3 font-heading text-2xl font-bold leading-tight">
                                    Let's talk directly.
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-slate-300">
                                    Have a quick question or want to discuss a
                                    service? Start a WhatsApp conversation with
                                    the Tribus TSG team.
                                </p>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Chat with Tribus TSG on WhatsApp"
                                    className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-[#25D366] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#1EBE5D]"
                                >
                                    <WhatsAppIcon size={21} />
                                    Chat with us on WhatsApp
                                    <ArrowUpRight size={17} />
                                </a>
                            </div>

                            {/* What happens next */}
                            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                                    What happens next
                                </p>

                                <h2 className="mt-3 font-heading text-2xl font-bold text-brand-navy">
                                    Your enquiry matters.
                                </h2>

                                <div className="mt-7 space-y-6">
                                    {[
                                        {
                                            number: '01',
                                            title: 'Submit your enquiry',
                                            description:
                                                'Tell us about the service or support you require.',
                                        },
                                        {
                                            number: '02',
                                            title: 'Our team reviews it',
                                            description:
                                                'We assess your requirements and the information provided.',
                                        },
                                        {
                                            number: '03',
                                            title: 'We follow up',
                                            description:
                                                'Our team gets in touch to discuss the next steps.',
                                        },
                                    ].map((step) => (
                                        <div
                                            key={step.number}
                                            className="flex gap-4"
                                        >
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-xs font-bold text-amber-800">
                                                {step.number}
                                            </span>

                                            <div>
                                                <h3 className="text-sm font-bold text-brand-navy">
                                                    {step.title}
                                                </h3>
                                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Social links */}
                            <div className="rounded-2xl border border-slate-200 bg-white p-7">
                                <h3 className="font-heading text-lg font-bold text-brand-navy">
                                    Follow Tribus TSG
                                </h3>

                                <ul className="mt-4 divide-y divide-slate-100">
                                    {socialLinks.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="group flex items-center justify-between py-3 text-sm font-medium text-slate-600 transition hover:text-amber-700"
                                            >
                                                {link.label}
                                                <ArrowUpRight
                                                    size={16}
                                                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="border-t border-slate-200 bg-white px-5 py-10 lg:px-8">
                    <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="font-heading text-xl font-bold text-brand-navy">
                                Ready to work with Tribus TSG?
                            </p>
                            <p className="mt-2 text-sm text-slate-500">
                                Get in touch and let's explore how we can help.
                            </p>
                        </div>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Contact Tribus TSG on WhatsApp"
                            className="inline-flex items-center gap-3 self-start rounded-lg bg-brand-gold px-6 py-3.5 text-sm font-bold text-brand-navy transition hover:bg-amber-400 sm:self-auto"
                        >
                            <WhatsAppIcon size={19} />
                            Contact us on WhatsApp
                            <ArrowRight size={16} />
                        </a>
                    </div>
                </section>
            </main>
        </>
    )
}