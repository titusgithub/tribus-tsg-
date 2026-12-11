import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { socialLinks } from '../data/company'

const exploreLinks = [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Careers', href: '/careers' },
    { label: 'News', href: '/news' },
    { label: 'Partners', href: '/#partners' },
    { label: 'Contact', href: '/contact' },
]

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-[#08111f] text-white">
            <div className="pointer-events-none absolute -right-36 -top-40 h-80 w-80 rounded-full border border-white/6" />
            <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-14">
                <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr]">
                    <div>
                        <Link to="/" className="inline-flex items-center gap-3">
                            <img
                                src={`${import.meta.env.BASE_URL}images/tribus-logo.png`}
                                alt="Tribus TSG Limited"
                                width="60"
                                height="50"
                                className="h-12 w-auto object-contain"
                            />
                            <span className="flex flex-col">
                                <span className="font-heading text-sm font-extrabold tracking-[0.14em] text-white">
                                    TRIBUS TSG
                                </span>
                                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                                    The Solutions Group
                                </span>
                            </span>
                        </Link>
                        <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                            A social enterprise fostering sustainable value through
                            technology, security and specialist services.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white">
                            Explore
                        </h2>
                        <ul className="space-y-3">
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-amber-400"
                                    >
                                        {link.label}
                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white">
                            Follow Tribus TSG
                        </h2>
                        <ul className="flex flex-wrap gap-3">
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
                        <Link
                            to="/contact"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-brand-gold"
                        >
                            Make an enquiry
                            <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} Tribus TSG. All rights reserved.
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 transition hover:border-brand-gold/50 hover:text-amber-400"
                    >
                        Back to top
                        <ArrowUpRight size={13} />
                    </Link>
                </div>
            </div>
        </footer>
    )
}
