import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { socialLinks } from '../data/company'

const exploreLinks = [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Careers', href: '/careers' },
    { label: 'News', href: '/news' },
    { label: 'Clients & Partners', href: '/#partners' },
    { label: 'Contact', href: '/contact' },
]

const whatsappUrl = 'https://wa.me/254180351333'

function WhatsAppIcon() {
    return (
        <svg
            viewBox="0 0 32 32"
            className="h-4 w-4"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M16.02 3C8.85 3 3.02 8.82 3.02 15.98c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.75a13.02 13.02 0 0 0 6.34 1.62h.01c7.16 0 13-5.82 13-12.98 0-3.47-1.35-6.73-3.81-9.18A12.91 12.91 0 0 0 16.02 3Zm0 23.67h-.01c-1.94 0-3.84-.52-5.49-1.5l-.39-.23-3.97 1.04 1.06-3.87-.25-.4a10.77 10.77 0 0 1-1.65-5.73c0-5.93 4.83-10.75 10.76-10.75 2.87 0 5.57 1.12 7.6 3.15a10.68 10.68 0 0 1 3.15 7.6c0 5.93-4.83 10.76-10.76 10.76Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.59-.95-.84-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.15-.15.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68 0 1.58 1.14 3.11 1.3 3.33.16.21 2.24 3.42 5.43 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.3-.21-.62-.37Z" />
        </svg>
    )
}

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#07101d] text-white">
            <div className="mx-auto max-w-7xl px-5 pb-5 pt-10 lg:px-8 lg:pt-12">
                <div className="grid gap-9 border-b border-white/10 pb-9 md:grid-cols-[1.2fr_0.8fr] lg:grid-cols-[1.2fr_0.8fr_0.7fr]">
                    <div>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-3"
                            aria-label="Tribus TSG home"
                        >
                            <img
                                src={`${import.meta.env.BASE_URL}images/tribus-logo.png`}
                                alt="Tribus TSG Limited"
                                width="60"
                                height="50"
                                className="h-10 w-auto object-contain"
                            />

                            <span className="flex flex-col">
                                <span className="font-heading text-sm font-extrabold tracking-[0.15em] text-white">
                                    TRIBUS TSG
                                </span>
                                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                                    The Solutions Group
                                </span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-xs leading-6 text-slate-400">
                            A social enterprise fostering sustainable value
                            through technology, security and specialist
                            services.
                        </p>
                    </div>

                    <nav aria-label="Footer navigation">
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                            Explore
                        </h2>

                        <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        className="text-xs text-slate-400 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                            Connect with us
                        </h2>

                        <ul
                            className="mt-4 flex flex-wrap gap-2"
                            aria-label="Follow Tribus TSG"
                        >
                            {socialLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`Follow Tribus TSG on ${link.label}`}
                                        className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 text-[10px] font-medium text-slate-400 transition-colors hover:border-brand-gold/60 hover:text-brand-gold"
                                    >
                                        {link.label}
                                        <ArrowUpRight size={12} />
                                    </a>
                                </li>
                            ))}

                            <li>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Chat with Tribus TSG on WhatsApp"
                                    className="inline-flex items-center gap-1.5 border border-[#25D366]/40 px-3 py-2 text-[10px] font-semibold text-[#25D366] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
                                >
                                    <WhatsAppIcon />
                                    WhatsApp
                                    <ArrowUpRight size={12} />
                                </a>
                            </li>
                        </ul>

                        <Link
                            to="/contact"
                            className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-brand-gold transition-colors hover:text-amber-300"
                        >
                            Make an enquiry
                            <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col gap-3 pt-5 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} Tribus TSG. All rights
                        reserved.
                    </p>

                    <Link
                        to="/"
                        className="inline-flex w-fit items-center gap-1 font-medium transition-colors hover:text-brand-gold"
                    >
                        Back to top
                        <ArrowUpRight size={12} />
                    </Link>
                </div>
            </div>
        </footer>
    )
}