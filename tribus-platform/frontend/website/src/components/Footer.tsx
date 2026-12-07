
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const exploreLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Our Services', href: '/services' },
    { label: 'Our Approach', href: '/#approach' },
    { label: 'Contact', href: '/#contact' },
]

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-white">
            <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-10">

                <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Company */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-flex items-center">
                            <img
                                src={`${import.meta.env.BASE_URL}images/tribus-logo.png`}
                                alt="Tribus TSG Limited"
                                className="h-16 w-auto max-w-[240px] object-contain"
                            />
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                            Bringing people, expertise and practical solutions together
                            to support organisations and the communities they serve.
                        </p>

                        <div className="mt-5 h-[2px] w-12 bg-amber-500" />
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white">
                            Explore
                        </h3>

                        <ul className="space-y-3">
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-200 hover:text-amber-400"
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

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white">
                            Get in touch
                        </h3>

                        <div className="space-y-4 text-sm text-slate-400">
                            <a
                                href="mailto:info@tribus-tsg.com"
                                className="flex items-start gap-3 transition-colors hover:text-amber-400"
                            >
                                <Mail size={16} className="mt-0.5 shrink-0 text-amber-500" />
                                <span>info@tribus-tsg.com</span>
                            </a>

                            <a
                                href="tel:+254798478132"
                                className="flex items-start gap-3 transition-colors hover:text-amber-400"
                            >
                                <Phone size={16} className="mt-0.5 shrink-0 text-amber-500" />
                                <span>+254 798 478 132</span>
                            </a>

                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-500" />
                                <span>Nairobi, Kenya</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} Tribus TSG Limited. All rights reserved.
                    </p>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 transition-colors hover:text-amber-400"
                    >
                        Back to top
                        <ArrowUpRight size={13} />
                    </Link>
                </div>
            </div>
        </footer>
    )
}
