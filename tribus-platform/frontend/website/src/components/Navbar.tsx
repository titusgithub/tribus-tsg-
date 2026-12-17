import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Careers', href: '/careers' },
    { label: 'News', href: '/news' },
    { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()
    const menuButtonRef = useRef<HTMLButtonElement>(null)

    const isActive = (href: string) => {
        if (href === '/') return location.pathname === '/'

        return (
            location.pathname === href ||
            location.pathname.startsWith(`${href}/`)
        )
    }

    useEffect(() => {
        setMenuOpen(false)

        const frame = window.requestAnimationFrame(() => {
            if (location.hash) {
                const sectionId = decodeURIComponent(location.hash.slice(1))
                const target = document.getElementById(sectionId)

                if (target) {
                    const headerOffset = 96
                    const targetPosition =
                        window.scrollY +
                        target.getBoundingClientRect().top -
                        headerOffset

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth',
                    })
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'auto' })
            }
        })

        return () => window.cancelAnimationFrame(frame)
    }, [location.pathname, location.hash, location.key])

    useEffect(() => {
        if (!menuOpen) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [menuOpen])

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#081321]/95 text-white shadow-[0_8px_30px_rgba(2,8,23,0.18)] backdrop-blur-xl">
            <div className="mx-auto flex h-19 max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">
                <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="group flex shrink-0 items-center gap-3"
                    aria-label="Tribus TSG home"
                >
                    <img
                        src={`${import.meta.env.BASE_URL}images/tribus-logo.png`}
                        alt="Tribus TSG Limited"
                        width="60"
                        height="50"
                        fetchPriority="high"
                        className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />

                    <span className="flex flex-col">
                        <span className="font-heading text-[13px] font-extrabold tracking-[0.16em] text-white">
                            TRIBUS TSG
                        </span>
                        <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                            The Solutions Group
                        </span>
                    </span>
                </Link>

                <nav
                    className="hidden items-center gap-1 xl:flex"
                    aria-label="Main navigation"
                >
                    {links.map((link) => {
                        const active = isActive(link.href)

                        return (
                            <Link
                                key={link.label}
                                to={link.href}
                                aria-current={active ? 'page' : undefined}
                                className={`relative px-3 py-3 text-[11px] font-semibold tracking-wide transition-colors duration-200 ${
                                    active
                                        ? 'text-brand-gold'
                                        : 'text-slate-300 hover:text-white'
                                }`}
                            >
                                {link.label}

                                <span
                                    className={`absolute bottom-1 left-3 right-3 h-px bg-brand-gold transition-transform duration-300 ${
                                        active
                                            ? 'scale-x-100'
                                            : 'scale-x-0'
                                    }`}
                                />
                            </Link>
                        )
                    })}
                </nav>

                <Link
                    to="/contact"
                    className="hidden shrink-0 items-center gap-2 bg-brand-gold px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-brand-navy transition-colors hover:bg-amber-300 xl:inline-flex"
                >
                    Make an enquiry
                    <ArrowUpRight size={15} />
                </Link>

                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white transition-colors hover:border-brand-gold hover:text-brand-gold xl:hidden"
                    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            <div
                id="mobile-navigation"
                hidden={!menuOpen}
                className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-[#081321] xl:hidden"
            >
                <nav
                    className="mx-auto max-w-7xl px-5 pb-6 pt-3"
                    aria-label="Mobile navigation"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                        {links.map((link) => {
                            const active = isActive(link.href)

                            return (
                                <Link
                                    key={link.label}
                                    to={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    aria-current={active ? 'page' : undefined}
                                    className={`flex items-center justify-between border-b border-white/8 px-3 py-4 text-sm font-semibold transition-colors hover:text-brand-gold ${
                                        active
                                            ? 'text-brand-gold'
                                            : 'text-slate-300'
                                    }`}
                                >
                                    {link.label}
                                    <ArrowUpRight
                                        size={15}
                                        className={
                                            active
                                                ? 'text-brand-gold'
                                                : 'text-slate-500'
                                        }
                                    />
                                </Link>
                            )
                        })}
                    </div>

                    <Link
                        to="/contact"
                        onClick={() => setMenuOpen(false)}
                        className="mt-5 flex min-h-12 items-center justify-center gap-2 bg-brand-gold px-5 text-sm font-bold text-brand-navy transition-colors hover:bg-amber-300"
                    >
                        Make an enquiry
                        <ArrowUpRight size={16} />
                    </Link>

                    <p className="mt-5 text-center text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                        TRIBUS TECHNICAL SERVICES GROUP
                    </p>
                </nav>
            </div>
        </header>
    )
}
