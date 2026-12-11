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

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#08111f] text-white">
            <div className="mx-auto max-w-7xl px-5 py-5 lg:px-8 lg:py-6">
                <div className="flex flex-col gap-5 border-b border-white/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <Link to="/" className="inline-flex w-fit items-center gap-2.5">
                            <img
                                src={`${import.meta.env.BASE_URL}images/tribus-logo.png`}
                                alt="Tribus TSG Limited"
                                width="60"
                                height="50"
                                className="h-9 w-auto object-contain"
                            />
                            <span className="flex flex-col">
                                <span className="font-heading text-xs font-extrabold tracking-[0.14em] text-white">
                                    TRIBUS TSG
                                </span>
                                <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                                    The Solutions Group
                                </span>
                            </span>
                        </Link>
                        <p className="max-w-sm text-xs leading-5 text-slate-400 sm:border-l sm:border-white/10 sm:pl-4">
                            A social enterprise fostering sustainable value through technology, security and specialist services.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:justify-end">
                        <nav aria-label="Footer navigation">
                            <ul className="flex flex-wrap gap-x-4 gap-y-2">
                                {exploreLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            to={link.href}
                                            className="text-xs font-medium text-slate-400 transition hover:text-amber-400"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <ul className="flex flex-wrap gap-2" aria-label="Follow Tribus TSG">
                            {socialLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`Follow Tribus TSG on ${link.label}`}
                                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 px-2.5 text-[11px] font-medium text-slate-400 transition hover:border-brand-gold/50 hover:bg-white/5 hover:text-brand-gold"
                                    >
                                        {link.label}
                                        <ArrowUpRight size={12} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col gap-2 pt-4 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} Tribus TSG. All rights reserved.</p>
                    <Link
                        to="/"
                        className="inline-flex w-fit items-center gap-1 font-medium transition hover:text-amber-400"
                    >
                        Back to top
                        <ArrowUpRight size={12} />
                    </Link>
                </div>
            </div>
        </footer>
    )
}
