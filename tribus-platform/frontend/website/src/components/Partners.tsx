import { Building2, Handshake } from 'lucide-react'

const partners = [
    {
        name: 'Haco Industries',
        relationship: 'Partner',
        description: 'Partner organisation',
        icon: Handshake,
    },
    {
        name: 'Centum Group',
        relationship: 'Group affiliation',
        description: 'Member of Centum Group',
        icon: Building2,
    },
]

export default function Partners() {
    return (
        <section
            id="partners"
            className="bg-white px-5 py-20 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-9 max-w-2xl">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                        Our network
                    </p>
                    <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                        Partners & affiliations
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                        Organisations connected to the Tribus TSG network.
                    </p>
                </div>

                <ul className="grid gap-4 md:grid-cols-2">
                    {partners.map(({ name, relationship, description, icon: Icon }) => (
                        <li key={name}>
                            <article className="flex h-full items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:bg-white hover:shadow-lg sm:p-7">
                                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-navy text-brand-gold">
                                    <Icon size={23} />
                                </span>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
                                        {relationship}
                                    </p>
                                    <h3 className="mt-2 font-heading text-xl font-bold text-slate-950">
                                        {name}
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-600">
                                        {description}
                                    </p>
                                </div>
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
