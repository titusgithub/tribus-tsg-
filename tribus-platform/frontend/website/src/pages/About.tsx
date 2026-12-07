
import { Target, Eye, Award, Users } from 'lucide-react'

const values = [
    {
        icon: Target,
        title: 'Our Mission',
        description:
            'To deliver practical, reliable solutions that address organisational needs and create meaningful value.',
    },
    {
        icon: Eye,
        title: 'Our Vision',
        description:
            'To be a trusted solutions partner recognised for professionalism, innovation and service excellence.',
    },
    {
        icon: Award,
        title: 'Our Values',
        description:
            'Integrity, accountability, collaboration, professionalism and continuous improvement.',
    },
    {
        icon: Users,
        title: 'Our People',
        description:
            'We recognise that capable people and strong working relationships are central to effective service delivery.',
    },
]

export default function About() {
    return (
        <main className="bg-white pt-[82px]">
            <section className="relative isolate overflow-hidden bg-brand-navy px-5 py-24 text-white lg:px-8 lg:py-32">
                <div className="pointer-events-none absolute inset-0 -z-10 opacity-15">
                    <div className="absolute -right-20 -top-40 h-[520px] w-[520px] rounded-full border border-white/40" />
                    <div className="absolute -right-4 -top-24 h-[370px] w-[370px] rounded-full border border-brand-gold/60" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/25 to-transparent" />
                </div>
                <div className="mx-auto max-w-7xl">
                    <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-gold">
                        About Tribus TSG
                    </p>
                    <h1 className="mt-6 max-w-3xl font-heading text-5xl font-bold leading-[1.08] tracking-tight md:text-6xl">
                        Building solutions around people and organisations.
                    </h1>
                    <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                        Explore our company, our approach and the principles that guide
                        our work.
                    </p>
                </div>
            </section>

            <section className="px-5 py-20 lg:px-8 lg:py-28">
                <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                            Who we are
                        </p>
                        <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl">
                            A solutions-focused organisation.
                        </h2>
                    </div>
                    <div className="space-y-5 text-base leading-8 text-slate-600">
                        <p>
                            Tribus TSG brings together expertise across different service
                            areas to support organisations with their operational needs.
                        </p>
                        <p>
                            Our focus is on understanding each client's requirements and
                            developing practical approaches that support their objectives.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-[#f3f5f8] px-5 py-20 lg:px-8 lg:py-28">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 max-w-2xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">
                            What guides us
                        </p>
                        <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                            Our purpose and principles.
                        </h2>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((item) => {
                            const Icon = item.icon
                            return (
                                <article
                                    key={item.title}
                                    className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_rgba(16,28,50,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(16,28,50,0.08)]"
                                >
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
                                        <Icon size={24} className="text-amber-700" />
                                    </span>
                                    <h3 className="mt-6 font-heading text-lg font-bold text-slate-950">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>
        </main>
    )
}
