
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
            {/* Background details */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,.3)_1px,transparent_1px)] bg-size-[24px_24px] opacity-20" />

            <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-80 w-80 rounded-full border border-white/10 sm:h-120 sm:w-120" />

            <div className="mx-auto grid w-full max-w-7xl items-center gap-9 px-4 pb-12 pt-28 sm:gap-10 sm:px-6 sm:pb-16 sm:pt-32 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:py-24 xl:gap-16">
                {/* Text content */}
                <div className="min-w-0 max-w-3xl">
                    <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-gold/30 bg-white/5 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-brand-gold sm:px-4 sm:text-[10px] sm:tracking-[0.2em]">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                        <span>{eyebrow}</span>
                    </p>

                    <h1 className="mt-5 max-w-3xl break-words font-heading text-[2rem] font-bold leading-[1.12] tracking-tight sm:mt-6 sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl">
                        {title}
                    </h1>

                    <p className="mt-4 max-w-2xl text-[13px] leading-7 text-slate-300 sm:mt-6 sm:text-sm sm:leading-8 lg:text-base">
                        {description}
                    </p>

                    {children && (
                        <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center [&>a]:w-full [&>a]:justify-center sm:[&>a]:w-auto">
                            {children}
                        </div>
                    )}
                </div>

                {/* Image */}
                <div className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
                    <div className="absolute -inset-1.5 rotate-1 rounded-2xl bg-brand-gold/20 sm:-inset-2 sm:rounded-3xl sm:rotate-2" />

                    <figure className="relative overflow-hidden rounded-2xl border border-white/15 bg-brand-slate shadow-[0_25px_70px_rgba(2,8,23,0.35)] sm:rounded-3xl">
                        <img
                            src={image}
                            alt={imageAlt}
                            fetchPriority="high"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover sm:aspect-[4/3] lg:aspect-[5/4]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />

                        {imageLabel && (
                            <figcaption className="absolute bottom-4 left-4 right-4 text-xs font-semibold leading-5 tracking-wide text-white sm:bottom-6 sm:left-6 sm:right-6 sm:text-sm">
                                {imageLabel}
                            </figcaption>
                        )}
                    </figure>

                    <span
                        aria-hidden="true"
                        className="absolute -bottom-3 -left-3 hidden h-12 w-12 rounded-xl border border-white/20 bg-brand-navy shadow-lg sm:block lg:h-16 lg:w-16"
                    />
                </div>
            </div>
        </section>
    )
}
