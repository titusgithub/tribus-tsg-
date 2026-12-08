import { useState, type FormEvent } from 'react'
import {
    ArrowUpRight,
    CircleAlert,
    Mail,
    Send,
    ShieldCheck,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'
import { socialLinks } from '../data/company'
import { services } from '../data/services'

const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? ''

const fieldClassName =
    'mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 disabled:cursor-not-allowed disabled:bg-slate-100'

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function Contact() {
    const [searchParams] = useSearchParams()
    const requestedService = searchParams.get('service')
    const selectedService =
        services.find((service) => service.title === requestedService)?.title ?? ''
    const [submissionStatus, setSubmissionStatus] =
        useState<SubmissionStatus>('idle')

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!formEndpoint) {
            return
        }

        const form = event.currentTarget
        setSubmissionStatus('submitting')

        try {
            const response = await fetch(formEndpoint, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form),
            })

            if (!response.ok) {
                throw new Error(`Formspree returned ${response.status}`)
            }

            form.reset()
            setSubmissionStatus('success')
        } catch (error) {
            console.error('Unable to submit the contact form', error)
            setSubmissionStatus('error')
        }
    }

    const isFormDisabled =
        !formEndpoint || submissionStatus === 'submitting'

    return (
        <>
            <PageMeta
                title="Contact Tribus TSG | Make an Enquiry"
                description="Use the on-page enquiry form to contact Tribus TSG about security guarding, security systems, technology, ICT and specialist services."
                path="/contact"
            />
            <main id="main-content" className="bg-white">
                <PageHero
                    eyebrow="Contact"
                    title="Start a conversation with Tribus TSG."
                    description="Send an enquiry using the form below. The Tribus TSG team can follow up about security guarding, security systems, networking, ICT, consultancy or other services."
                    image={`${import.meta.env.BASE_URL}images/it-consulting.jpg`}
                    imageAlt="A technology consultant presenting during a workshop"
                    imageLabel="Tell us what you need"
                />

                <section className="bg-slate-50 px-5 py-14 lg:px-8 lg:py-20">
                    <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(16,28,50,0.08)]">
                            <header className="border-b border-slate-200 bg-white px-6 py-6 sm:px-8 sm:py-7">
                                <div className="flex items-start gap-4">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                                        <Mail size={21} />
                                    </span>
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                            Enquiry form
                                        </p>
                                        <h2 className="mt-2 font-heading text-2xl font-bold text-slate-950 sm:text-3xl">
                                            Tell us what you need.
                                        </h2>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">
                                            Share a few details and the team can
                                            understand your requirements.
                                        </p>
                                    </div>
                                </div>
                                {selectedService && (
                                    <p                                     className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-slate-700">
                                        <span className="font-semibold">
                                            Selected service
                                        </span>
                                        <span>{selectedService}</span>
                                    </p>
                                )}
                            </header>

                            <div className="px-6 py-6 sm:px-8 sm:py-8">
                                {!formEndpoint && (
                                    <p
                                        role="status"
                                        className="mb-7 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-slate-700"
                                    >
                                        <CircleAlert
                                            size={18}
                                            className="mt-0.5 shrink-0 text-amber-700"
                                        />
                                        <span>
                                            Online submissions are not available yet.
                                            The enquiry form is being connected.
                                        </span>
                                    </p>
                                )}

                                <form
                                    className="space-y-7"
                                    onSubmit={handleSubmit}
                                >
                                    <input
                                        type="hidden"
                                        name="_subject"
                                        value="New enquiry from Tribus TSG website"
                                    />
                                    <div className="hidden" aria-hidden="true">
                                        <label htmlFor="website">
                                            Leave this blank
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
                                        disabled={isFormDisabled}
                                        className="space-y-7"
                                    >
                                        <legend className="sr-only">
                                            Your enquiry details
                                        </legend>
                                        <div>
                                            <div className="mb-4 flex items-center gap-3">
                                                <span className="text-xs font-bold tracking-[0.16em] text-amber-700">
                                                    01
                                                </span>
                                                <h3 className="font-heading text-base font-bold text-slate-950">
                                                    Your details
                                                </h3>
                                            </div>
                                            <div className="grid gap-5 sm:grid-cols-2">
                                                <label className="block text-sm font-semibold text-slate-800">
                                                    Full name
                                                    <span
                                                        aria-hidden="true"
                                                        className="ml-1 text-amber-700"
                                                    >
                                                        *
                                                    </span>
                                                    <input
                                                        className={fieldClassName}
                                                        type="text"
                                                        name="name"
                                                        autoComplete="name"
                                                        maxLength={100}
                                                        required
                                                    />
                                                </label>
                                                <label className="block text-sm font-semibold text-slate-800">
                                                    Email address
                                                    <span
                                                        aria-hidden="true"
                                                        className="ml-1 text-amber-700"
                                                    >
                                                        *
                                                    </span>
                                                    <input
                                                        className={fieldClassName}
                                                        type="email"
                                                        name="email"
                                                        autoComplete="email"
                                                        maxLength={254}
                                                        required
                                                    />
                                                </label>
                                                <label className="block text-sm font-semibold text-slate-800">
                                                    Phone number
                                                    <input
                                                        className={fieldClassName}
                                                        type="tel"
                                                        name="phone"
                                                        autoComplete="tel"
                                                        maxLength={40}
                                                    />
                                                </label>
                                            </div>
                                        </div>

                                        <div className="border-t border-slate-200 pt-6">
                                            <div className="mb-4 flex items-center gap-3">
                                                <span className="text-xs font-bold tracking-[0.16em] text-amber-700">
                                                    02
                                                </span>
                                                <h3 className="font-heading text-base font-bold text-slate-950">
                                                    Project details
                                                </h3>
                                            </div>
                                            <div className="space-y-5">
                                                <label className="block text-sm font-semibold text-slate-800">
                                                    Service
                                                    <span
                                                        aria-hidden="true"
                                                        className="ml-1 text-amber-700"
                                                    >
                                                        *
                                                    </span>
                                                    <select
                                                        className={fieldClassName}
                                                        name="service"
                                                        defaultValue={selectedService}
                                                        required
                                                    >
                                                        <option
                                                            value=""
                                                            disabled
                                                        >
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
                                                <label className="block text-sm font-semibold text-slate-800">
                                                    How can we help?
                                                    <span
                                                        aria-hidden="true"
                                                        className="ml-1 text-amber-700"
                                                    >
                                                        *
                                                    </span>
                                                    <textarea
                                                        className={`${fieldClassName} min-h-36 resize-y`}
                                                        name="message"
                                                        rows={5}
                                                        minLength={10}
                                                        maxLength={5000}
                                                        required
                                                    />
                                                </label>
                                            </div>
                                        </div>
                                    </fieldset>

                                    <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                        <ShieldCheck
                                            size={18}
                                            className="mt-0.5 shrink-0 text-slate-500"
                                        />
                                        <p className="text-xs leading-5 text-slate-500">
                                            Your details will be processed by Formspree
                                            and shared with Tribus TSG so the team can
                                            respond. Please don’t include passwords or
                                            sensitive security information.
                                        </p>
                                    </div>

                                    {submissionStatus === 'success' && (
                                        <p
                                            role="status"
                                            className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800"
                                        >
                                            Thank you. Your enquiry has been sent.
                                        </p>
                                    )}
                                    {submissionStatus === 'error' && (
                                        <p
                                            role="alert"
                                            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700"
                                        >
                                            We couldn’t send your enquiry. Please try
                                            again.
                                        </p>
                                    )}

                                    <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-xs leading-5 text-slate-500">
                                            Fields marked with * are required.
                                        </p>
                                        <button
                                            type="submit"
                                            disabled={isFormDisabled}
                                            className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-navy px-6 py-4 text-sm font-bold text-white shadow-lg shadow-brand-navy/10 transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                                        >
                                            {submissionStatus === 'submitting'
                                                ? 'Sending enquiry...'
                                                : formEndpoint
                                                  ? 'Send enquiry'
                                                  : 'Form setup pending'}
                                            <Send size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <aside className="relative isolate overflow-hidden rounded-3xl bg-brand-navy px-7 py-8 text-white shadow-xl shadow-brand-navy/10 sm:px-8 sm:py-10">
                            <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                                What to expect
                            </p>
                            <h2 className="mt-4 font-heading text-2xl font-bold leading-tight sm:text-3xl">
                                Start with the details that matter.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                Choose a service and describe your requirements. This
                                helps the Tribus TSG team understand your enquiry.
                            </p>
                            <ol className="mt-7 divide-y divide-white/15 border-y border-white/15">
                                {[
                                    'Select the service you’re interested in',
                                    'Share the key details of your requirement',
                                    'The team can follow up with you',
                                ].map((item, index) => (
                                    <li
                                        key={item}
                                        className="flex gap-4 py-4 text-sm leading-6 text-slate-200"
                                    >
                                        <span className="text-xs font-bold tracking-[0.16em] text-brand-gold">
                                            0{index + 1}
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ol>
                            <div className="mt-8 border-t border-white/15 pt-6">
                                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                                    Follow Tribus TSG
                                </h3>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {socialLinks.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm text-slate-300 transition hover:border-brand-gold hover:bg-white/5 hover:text-brand-gold"
                                            >
                                                {link.label}
                                                <ArrowUpRight size={13} />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    )
}
