
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Our Services', href: '/services' },
    { label: 'Our Approach', href: '/#approach' },
    { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const sectionId = location.hash.substring(1)

            requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                })
            })
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }, [location.pathname, location.hash])

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0b1424]/95 text-white shadow-[0_8px_30px_rgba(2,8,23,0.12)] backdrop-blur-xl">
            <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 lg:px-8">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="flex shrink-0 items-center transition-opacity hover:opacity-80"
                    aria-label="Tribus TSG homepage"
                >
                    <img
                        src={`${import.meta.env.BASE_URL}images/tribus-logo.png`}
                        alt="Tribus TSG Limited"
                        className="h-[58px] w-auto max-w-[220px] object-contain brightness-125 contrast-125"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav
                    className="hidden items-center gap-1 lg:flex"
                    aria-label="Main navigation"
                >
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            className={`group relative rounded-full px-4 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-200 hover:text-white ${location.pathname === link.href || (link.href === '/' && location.pathname === '/') ? 'text-white' : 'text-slate-300'}`}
                        >
                            {link.label}

                            <span className={`absolute bottom-1 left-4 h-px bg-brand-gold transition-all duration-300 group-hover:right-4 ${location.pathname === link.href ? 'right-4' : 'right-full'}`} />
                        </Link>
                    ))}
                </nav>

                {/* Desktop Contact Button */}
                <Link
                    to="/#contact"
                    className="hidden items-center gap-2 rounded-md bg-brand-gold px-5 py-3 text-xs font-bold tracking-wide text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300 lg:inline-flex"
                >
                    Let's talk
                    <ArrowUpRight size={15} />
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-md border border-white/15 p-2.5 text-white transition hover:border-brand-gold hover:text-brand-gold lg:hidden"
                    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`overflow-hidden border-t border-white/10 bg-[#0b1424] transition-all duration-300 lg:hidden ${menuOpen
                    ? 'max-h-[420px] opacity-100'
                    : 'max-h-0 border-t-0 opacity-0'
                    }`}
            >
                <nav className="mx-auto max-w-7xl px-5 py-4">
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="flex items-center justify-between border-b border-white/10 py-4 text-[13px] font-medium tracking-wide text-slate-300 transition hover:text-amber-400"
                        >
                            {link.label}
                            <ArrowUpRight size={15} className="text-slate-600" />
                        </Link>
                    ))}

                    <Link
                        to="/#contact"
                        onClick={closeMenu}
                        tabIndex={menuOpen ? 0 : -1}
                        className="mt-5 flex items-center justify-center gap-3 bg-amber-500 px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-950 transition hover:bg-amber-400"
                    >
                        Let's talk
                        <ArrowUpRight size={16} />
                    </Link>
                </nav>
            </div>
        </header>
    )
}
