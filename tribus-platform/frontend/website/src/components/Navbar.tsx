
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
        setMenuOpen(false)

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
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/95 text-white shadow-lg shadow-black/5 backdrop-blur-xl">
            <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="flex shrink-0 items-center transition-opacity hover:opacity-80"
                    aria-label="Tribus TSG homepage"
                >
                    <img
                        src="/images/tribus-logo.png"
                        alt="Tribus TSG Limited"
                        className="h-14 w-auto max-w-[220px] object-contain brightness-125 contrast-125"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav
                    className="hidden items-center gap-7 lg:flex xl:gap-9"
                    aria-label="Main navigation"
                >
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            className="group relative py-3 text-[12px] font-medium tracking-[0.07em] text-slate-300 transition-colors duration-300 hover:text-white"
                        >
                            {link.label}

                            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Desktop Contact Button */}
                <Link
                    to="/#contact"
                    className="hidden items-center gap-3 rounded-sm border border-amber-400/70 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.13em] text-amber-400 transition-all duration-300 hover:bg-amber-400 hover:text-slate-950 lg:inline-flex"
                >
                    Let's talk
                    <ArrowUpRight size={15} />
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-sm border border-white/15 p-2.5 text-white transition hover:border-amber-400 hover:text-amber-400 lg:hidden"
                    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`overflow-hidden border-t border-white/10 bg-slate-950 transition-all duration-300 lg:hidden ${menuOpen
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
