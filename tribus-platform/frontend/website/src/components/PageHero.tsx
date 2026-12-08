import type { ReactNode } from 'react'

type PageHeroProps = {
    eyebrow: string
    title: string
    description: string
    image: string
    imageAlt: string
    imageLabel?: string
    children?: ReactNode
}

export default function PageHero({
    eyebrow,
    title,
    description,
    image,
    imageAlt,
    imageLabel,
    children,
}: PageHeroProps) {
    return (
        <section className="relative isolate overflow-hidden bg-brand-navy text-white">
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.32)_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="pointer-events-none absolute -right-36 -top-44 -z-10 h-[520px] w-[520px] rounded-full border border-white/10" />
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-28 sm:gap-10 sm:px-5 sm:pb-14 sm:pt-36 lg:min-h-[570px] lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.8fr)] lg:gap-16 lg:px-8 lg:pb-16 lg:pt-32">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-white/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                        {eyebrow}
                    </p>
                    <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:mt-6 sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-6 sm:text-base sm:leading-8">
                        {description}
                    </p>
                    {children && (
                        <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                            {children}
                        </div>
                    )}
                </div>

                <div className="relative mx-auto w-full max-w-[510px]">
                    <div className="absolute -inset-2 rotate-2 rounded-[2rem] bg-brand-gold/20" />
                    <figure className="relative overflow-hidden rounded-3xl border border-white/15 bg-brand-slate shadow-[0_30px_90px_rgba(2,8,23,0.35)] sm:rounded-[1.75rem]">
                        <img
                            src={image}
                            alt={imageAlt}
                            fetchPriority="high"
                            decoding="async"
                            className="aspect-[4/3] w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                        {imageLabel && (
                            <figcaption className="absolute bottom-5 left-5 right-5 text-sm font-semibold tracking-wide text-white">
                                {imageLabel}
                            </figcaption>
                        )}
                    </figure>
                    <span
                        aria-hidden="true"
                        className="absolute -bottom-4 -left-4 hidden h-16 w-16 rounded-2xl border border-white/20 bg-brand-navy shadow-lg sm:block"
                    />
                </div>
            </div>
        </section>
    )
}
