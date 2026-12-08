import centumLogo from '../assets/partners/centum-logo.png'
import hacoLogo from '../assets/partners/haco-logo.webp'

const partners = [
    {
        name: 'Haco Industries',
        relationship: 'Partner',
        description: 'Partner organisation',
        logo: hacoLogo,
    },
    {
        name: 'Centum Group',
        relationship: 'Group affiliation',
        description: 'Member of Centum Group',
        logo: centumLogo,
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
                    {partners.map(({ name, relationship, description, logo }) => (
                        <li key={name}>
                            <article className="flex h-full flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:bg-white hover:shadow-lg sm:flex-row sm:p-7 sm:text-left">
                                <div className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl bg-white p-3 sm:h-24 sm:w-44">
                                    <img
                                        src={logo}
                                        alt={`${name} logo`}
                                        className="max-h-full max-w-full object-contain"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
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
