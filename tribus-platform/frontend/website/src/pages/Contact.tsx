import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { officialContactUrl, socialLinks } from '../data/company'

export default function Contact() {
    const [searchParams] = useSearchParams()
    const service = searchParams.get('service')

    return (
        <>
            <PageMeta
                title="Contact Tribus TSG | Make an Enquiry"
                description="Contact Tribus TSG using the official enquiry form to discuss security, technology, ICT and specialist services."
                path="/contact"
            />
            <main id="main-content" className="bg-white">
                <section className="bg-brand-navy px-5 pb-16 pt-36 text-white lg:px-8 lg:pb-20 lg:pt-44">
                    <div className="mx-auto max-w-7xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                            Contact
                        </p>
                        <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Start a conversation with Tribus TSG.
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
                            Use the official enquiry form to share your requirements
                            about security systems, networking, ICT, consultancy or
                            other services.
                        </p>
                    </div>
                </section>

                <section className="px-5 py-16 lg:px-8 lg:py-24">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr]">
                        <div className="border border-slate-200 bg-[#f8f9fb] p-7 sm:p-9">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                Make an enquiry
                            </p>
                            <h2 className="mt-4 font-heading text-2xl font-bold text-slate-950">
                                Tell the team what you need.
                            </h2>
                            {service && (
                                <p className="mt-4 border-l-2 border-brand-gold pl-4 text-sm leading-6 text-slate-700">
                                    Selected service: <strong>{service}</strong>
                                </p>
                            )}
                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                                The enquiry form is hosted on Tribus TSG’s official
                                website. It opens in a new tab so you can return here
                                afterwards.
                            </p>
                            <a
                                href={officialContactUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-7 inline-flex items-center gap-3 bg-brand-navy px-6 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
                            >
                                Open official enquiry form
                                <ExternalLink size={16} />
                            </a>
                        </div>

                        <aside className="flex flex-col justify-center">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                                Follow Tribus TSG
                            </p>
                            <h2 className="mt-4 font-heading text-2xl font-bold text-slate-950">
                                Official social channels
                            </h2>
                            <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                                {socialLinks.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-center justify-between py-4 text-sm font-semibold text-slate-700 transition hover:text-amber-700"
                                        >
                                            {link.label}
                                            <ArrowUpRight
                                                size={16}
                                                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    )
}
