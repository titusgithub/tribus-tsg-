
import { useState, type FormEvent } from 'react'
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Mail,
    MapPin,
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
    'mt-2.5 w-full rounded-lg border border-slate-200 bg-[#FAFBFC] px-4 py-3.5 text-sm text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#C99A3B] focus:bg-white focus:ring-4 focus:ring-[#C99A3B]/10 disabled:cursor-not-allowed disabled:opacity-60'

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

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

const nextSteps = [
    {
        number: '01',
        title: 'Tell us what you need',
        description: 'Share your requirements through the enquiry form.',
    },
    {
        number: '02',
        title: 'We review your request',
        description: 'Our team considers your needs and the right approach.',
    },
    {
        number: '03',
        title: 'We get back to you',
        description: 'We follow up to discuss the way forward.',
    },
]

export default function Contact() {
    const [searchParams] = useSearchParams()
    const requestedService = searchParams.get('service')

    const [selectedService, setSelectedService] = useState(() =>
        services.find((service) => service.title === requestedService)?.title ?? ''
    )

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
                throw new Error(`Enquiry submission failed: ${response.status}`)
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
                description="Contact Tribus TSG about specialist training, integrated technologies, facilities management, HR services and branding and manufacturing."
                path="/contact"
            />

            <main id="main-content" className="bg-white">
                {/* Hero */}
                <section className="relative isolate overflow-hidden bg-[#091729] text-white">
                    <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full border border-white/[0.06]" />
                    <div className="pointer-events-none absolute -right-12 -top-20 h-[360px] w-[360px] rounded-full border border-brand-gold/15" />
                    <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-brand-gold/40 to-transparent" />

                    <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10 lg:pb-20 lg:pt-36">
                        <div className="grid items-end gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
                            <div className="max-w-3xl">
                                <div className="mb-6 flex items-center gap-3">
                                    <span className="h-0.5 w-9 bg-brand-gold" />
                                    <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                                        Contact Tribus TSG
                                    </p>
                                </div>

                                <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                                    Let's make the
                                    <br />
                                    <span className="text-brand-gold">
                                        right connection.
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                                    Tell us what your organisation needs. From
                                    specialist training and integrated
                                    technologies to facilities management and
                                    manufacturing, our team is ready to help.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <a
                                        href="#enquiry-form"
                                        className="group inline-flex items-center gap-3 rounded-lg bg-brand-gold px-6 py-3.5 text-sm font-bold text-[#091729] transition hover:bg-amber-400"
                                    >
                                        Make an enquiry
                                        <ArrowRight
                                            size={17}
                                            className="transition group-hover:translate-x-1"
                                        />
                                    </a>

                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#25D366] hover:text-[#25D366]"
                                    >
                                        <WhatsAppIcon size={19} />
                                        WhatsApp us
                                    </a>
                                </div>
                            </div>

                            <div className="hidden border-l border-white/15 pl-8 lg:block">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                                    Start a conversation
                                </p>
                                <p className="mt-4 font-heading text-xl font-semibold leading-snug text-white">
                                    One conversation can be the beginning of a
                                    stronger, safer operation.
                                </p>
                                <p className="mt-4 text-sm leading-7 text-slate-400">
                                    Connect with our team to explore a solution
                                    built around your organisation.
                                </p>
                            </div>
                        </div>

                        <div className="mt-14 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-8">
                            {[
                                ['01', 'General enquiries', 'Questions and information'],
                                ['02', 'Service enquiries', 'Discuss your requirements'],
                                ['03', 'Partnerships', 'Explore opportunities'],
                            ].map(([number, title, description]) => (
                                <div key={number} className="flex gap-4">
                                    <span className="text-xs font-bold text-brand-gold">
                                        {number}
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            {title}
                                        </p>
                                        <p className="mt-1 text-xs leading-6 text-slate-400">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Main contact area */}
                <section className="bg-[#F6F7F8] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
                    <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12">
                        {/* Form */}
                        <div
                            id="enquiry-form"
                            className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_45px_rgba(15,23,42,0.045)] sm:p-8 lg:p-10"
                        >
                            <div className="flex items-start justify-between gap-5 border-b border-slate-100 pb-7">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                        Your enquiry
                                    </p>
                                    <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#10223A] sm:text-3xl">
                                        How can we help?
                                    </h2>
                                    <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
                                        Complete the form below and our team
                                        will get in touch to discuss your
                                        requirements.
                                    </p>
                                </div>

                                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#10223A] text-brand-gold sm:flex">
                                    <Mail size={22} />
                                </span>
                            </div>

                            {selectedService && (
                                <div className="mt-6 flex flex-wrap items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-[#10223A]">
                                    <span className="font-bold">
                                        Enquiring about:
                                    </span>
                                    <span>{selectedService}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="mt-8 space-y-8">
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
                                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-50 text-[11px] font-bold text-amber-800">
                                            01
                                        </span>
                                        <span className="text-sm font-bold text-[#10223A]">
                                            Contact information
                                        </span>
                                    </legend>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <label className="block text-sm font-semibold text-slate-700">
                                            Full name
                                            <span className="ml-1 text-amber-700">*</span>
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
                                            <span className="ml-1 text-amber-700">*</span>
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
                                                placeholder="+254 7XX XXX XXX"
                                                autoComplete="tel"
                                                maxLength={40}
                                            />
                                        </label>
                                    </div>
                                </fieldset>

                                <fieldset
                                    disabled={isSubmitting}
                                    className="space-y-5 border-t border-slate-100 pt-7"
                                >
                                    <legend className="mb-5 flex items-center gap-3">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-50 text-[11px] font-bold text-amber-800">
                                            02
                                        </span>
                                        <span className="text-sm font-bold text-[#10223A]">
                                            Your requirements
                                        </span>
                                    </legend>

                                    <label className="block text-sm font-semibold text-slate-700">
                                        Service of interest
                                        <span className="ml-1 text-amber-700">*</span>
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
                                        Tell us about your enquiry
                                        <span className="ml-1 text-amber-700">*</span>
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

                                {submissionStatus === 'success' && (
                                    <div
                                        role="status"
                                        className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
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
                                        className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                                    >
                                        We couldn't send your enquiry. Please
                                        check your connection and try again.
                                    </div>
                                )}

                                <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="text-xs leading-5 text-slate-400">
                                        <span className="text-amber-700">*</span>
                                        {' '}Required fields
                                    </p>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#10223A] px-7 py-4 text-sm font-bold text-white transition duration-200 hover:bg-[#1B3555] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting
                                            ? 'Sending enquiry...'
                                            : 'Send your enquiry'}
                                        <Send
                                            size={16}
                                            className="text-brand-gold"
                                        />
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Contact details */}
                        <aside className="space-y-5">
                            <div className="overflow-hidden rounded-2xl bg-[#10223A] p-7 text-white sm:p-8">
                                <div className="flex items-center justify-between">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white">
                                        <WhatsAppIcon size={26} />
                                    </span>
                                    <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300">
                                        Direct contact
                                    </span>
                                </div>

                                <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                    Prefer WhatsApp?
                                </p>
                                <h2 className="mt-3 font-heading text-2xl font-bold leading-tight">
                                    Let's talk about what matters.
                                </h2>
                                <p className="mt-4 text-sm leading-7 text-slate-300">
                                    Start a direct conversation with our team
                                    about your service requirements or
                                    questions.
                                </p>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg bg-[#25D366] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#1EBE5D]"
                                >
                                    <WhatsAppIcon size={20} />
                                    Chat with our team
                                    <ArrowUpRight size={17} />
                                </a>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                    The process
                                </p>
                                <h2 className="mt-3 font-heading text-xl font-bold text-[#10223A]">
                                    What happens next?
                                </h2>

                                <div className="mt-7 space-y-6">
                                    {nextSteps.map((step, index) => (
                                        <div
                                            key={step.number}
                                            className="relative flex gap-4"
                                        >
                                            {index !== nextSteps.length - 1 && (
                                                <span className="absolute left-[15px] top-9 h-10 w-px bg-slate-200" />
                                            )}
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[11px] font-bold text-amber-800">
                                                {step.number}
                                            </span>
                                            <div>
                                                <h3 className="text-sm font-bold text-[#10223A]">
                                                    {step.title}
                                                </h3>
                                                <p className="mt-1 text-xs leading-6 text-slate-500">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-7">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#10223A]">
                                        <MapPin size={19} />
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-bold text-[#10223A]">
                                            Connect with Tribus
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Follow our latest updates
                                        </p>
                                    </div>
                                </div>

                                <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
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

                {/* Closing CTA */}
                <section className="border-t border-slate-100 bg-white px-5 py-10 sm:px-8 lg:px-10">
                    <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="font-heading text-xl font-bold text-[#10223A]">
                                Let's build a stronger partnership.
                            </p>
                            <p className="mt-2 text-sm text-slate-500">
                                Connect with Tribus TSG and move your next
                                project forward.
                            </p>
                        </div>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 self-start rounded-lg bg-brand-gold px-6 py-3.5 text-sm font-bold text-[#10223A] transition hover:bg-amber-400 sm:self-auto"
                        >
                            <WhatsAppIcon size={19} />
                            Start a conversation
                            <ArrowRight size={16} />
                        </a>
                    </div>
                </section>
            </main>
        </>
    )
}
