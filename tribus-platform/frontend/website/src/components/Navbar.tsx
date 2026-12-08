import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Approach', href: '/#approach' },
    { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const sectionId = decodeURIComponent(location.hash.slice(1))
            requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                })
            })
        } else {
            window.scrollTo({ top: 0, behavior: 'auto' })
        }
    }, [location.hash, location.pathname])

    return (
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0b1424]/90 text-white shadow-[0_8px_30px_rgba(2,8,23,0.12)] backdrop-blur-2xl">
            <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 lg:px-8">
                <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-80"
                    aria-label="Tribus TSG home"
                >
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
                        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                            The Solutions Group
                        </span>
                    </span>
                </Link>

                <nav
                    className="hidden items-center gap-1 lg:flex"
                    aria-label="Main navigation"
                >
                    {links.map((link) => {
                        const destination = link.href.split('#')[0]
                        const active = location.pathname === destination &&
                            (link.href !== '/#approach' || location.hash === '#approach')

                        return (
                            <Link
                                key={link.label}
                                to={link.href}
                                onClick={() => setMenuOpen(false)}
                                aria-current={active ? 'page' : undefined}
                                className={`group relative px-4 py-3 text-[13px] font-medium tracking-wide transition-colors hover:text-white ${active ? 'text-white' : 'text-slate-300'}`}
                            >
                                {link.label}
                                <span
                                    className={`absolute bottom-1 left-4 h-px bg-brand-gold transition-all duration-300 group-hover:right-4 ${active ? 'right-4' : 'right-full'}`}
                                />
                            </Link>
                        )
                    })}
                </nav>

                <Link
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="hidden items-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-xs font-bold tracking-wide text-brand-navy shadow-lg shadow-brand-gold/10 transition hover:-translate-y-0.5 hover:bg-amber-300 lg:inline-flex"
                >
                    Make an enquiry
                    <ArrowUpRight size={15} />
                </Link>

                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    className="rounded-xl border border-white/20 p-2.5 text-white transition hover:border-brand-gold hover:bg-white/5 hover:text-brand-gold lg:hidden"
                    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </div>

            {menuOpen && (
                <nav
                    id="mobile-navigation"
                    className="border-t border-white/10 bg-[#0b1424] px-5 py-3 shadow-2xl lg:hidden"
                    aria-label="Mobile navigation"
                >
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center justify-between border-b border-white/10 py-4 text-sm font-medium text-slate-200 transition hover:text-brand-gold"
                        >
                            {link.label}
                            <ArrowUpRight size={15} className="text-slate-500" />
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    )
}
