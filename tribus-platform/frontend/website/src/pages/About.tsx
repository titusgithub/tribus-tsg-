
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
        <main className="pt-24">
            <section className="bg-slate-950 px-5 py-24 text-white lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <p className="font-bold uppercase tracking-[0.2em] text-amber-400">
                        About Tribus TSG
                    </p>
                    <h1 className="mt-5 max-w-3xl text-5xl font-black leading-tight md:text-6xl">
                        Building solutions around people and organisations.
                    </h1>
                    <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                        Explore our company, our approach and the principles that guide
                        our work.
                    </p>
                </div>
            </section>

            <section className="px-5 py-20 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
                    <div>
                        <p className="font-bold uppercase tracking-widest text-amber-600">
                            Who we are
                        </p>
                        <h2 className="mt-4 text-4xl font-black text-slate-950">
                            A solutions-focused organisation.
                        </h2>
                    </div>
                    <div className="space-y-5 leading-8 text-slate-600">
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

            <section className="bg-slate-50 px-5 py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 max-w-2xl">
                        <p className="font-bold uppercase tracking-widest text-amber-600">
                            What guides us
                        </p>
                        <h2 className="mt-4 text-4xl font-black text-slate-950">
                            Our purpose and principles.
                        </h2>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((item) => {
                            const Icon = item.icon
                            return (
                                <article
                                    key={item.title}
                                    className="rounded-xl border border-slate-200 bg-white p-7"
                                >
                                    <Icon size={32} className="text-amber-500" />
                                    <h3 className="mt-6 text-xl font-bold text-slate-950">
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
