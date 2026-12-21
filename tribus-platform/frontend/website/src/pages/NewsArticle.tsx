
import { useEffect, useState } from 'react'
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Images,
    Share2,
    X,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import PageMeta from '../components/PageMeta'
import {
    fetchNewsArticle,
    formatNewsDate,
    type NewsArticle as NewsArticleData,
} from '../data/news'

function ArticleImage({
    src,
    alt,
    className = '',
}: {
    src: string
    alt: string
    className?: string
}) {
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        setFailed(false)
    }, [src])

    return (
        <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
            {failed ? (
                <div className="flex h-full min-h-32 items-center justify-center bg-linear-to-br from-brand-navy via-slate-800 to-slate-950">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/60">
                        TRIBUS TSG
                    </span>
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="h-full w-full object-cover"
                />
            )}
        </div>
    )
}

export default function NewsArticle() {
    const { slug = '' } = useParams()

    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

    const [result, setResult] = useState<{
        slug: string
        article: NewsArticleData | null
        error: string
    } | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        setLightboxIndex(null)

        fetchNewsArticle(slug, controller.signal)
            .then((article) => {
                setResult({
                    slug,
                    article,
                    error: '',
                })
            })
            .catch((requestError: unknown) => {
                if (
                    requestError instanceof Error &&
                    requestError.name === 'AbortError'
                ) {
                    return
                }

                setResult({
                    slug,
                    article: null,
                    error:
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load this article.',
                })
            })

        return () => controller.abort()
    }, [slug])

    const isCurrentResult = result?.slug === slug
    const article = isCurrentResult ? result.article : null
    const error = isCurrentResult ? result.error : ''
    const loading = !isCurrentResult

    const articleImages = article
        ? [
            ...(article.coverImagePath
                ? [
                    {
                        src: article.coverImagePath,
                        alt: `${article.title} featured photograph`,
                    },
                ]
                : []),
            ...article.galleryImagePaths.map((src, index) => ({
                src,
                alt: `${article.title} photograph ${index + 1}`,
            })),
        ]
        : []

    const galleryOffset = article?.coverImagePath ? 1 : 0

    const wordCount =
        article?.content.trim().split(/\s+/).filter(Boolean).length ?? 0

    const readingTime = Math.max(1, Math.ceil(wordCount / 200))

    const showPrevious = () => {
        setLightboxIndex((current) => {
            if (current === null || articleImages.length < 2) {
                return current
            }

            return (current - 1 + articleImages.length) % articleImages.length
        })
    }

    const showNext = () => {
        setLightboxIndex((current) => {
            if (current === null || articleImages.length < 2) {
                return current
            }

            return (current + 1) % articleImages.length
        })
    }

    const handleShare = async () => {
        if (!article) return

        const shareData = {
            title: article.title,
            text: article.summary,
            url: window.location.href,
        }

        try {
            if (navigator.share) {
                await navigator.share(shareData)
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(shareData.url)
                window.alert('Article link copied to clipboard.')
            }
        } catch (shareError) {
            if (
                shareError instanceof Error &&
                shareError.name !== 'AbortError'
            ) {
                console.error('Unable to share article:', shareError)
            }
        }
    }

    useEffect(() => {
        if (lightboxIndex === null) return

        const previousOverflow = document.body.style.overflow

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setLightboxIndex(null)
            }

            if (event.key === 'ArrowLeft') {
                showPrevious()
            }

            if (event.key === 'ArrowRight') {
                showNext()
            }
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [lightboxIndex, articleImages.length])

    return (
        <>
            <PageMeta
                title={
                    article
                        ? `${article.title} | Tribus TSG`
                        : 'News article | Tribus TSG'
                }
                description={
                    article?.summary ??
                    'Read the latest news and updates from Tribus TSG.'
                }
                path={`/news/${slug}`}
                noindex={!article}
            />

            <main id="main-content" className="min-h-screen bg-[#F7F7F4]">

                {/* Article heading */}
                <header className="border-b border-slate-200/80 bg-white px-5 pb-9 pt-28 sm:px-8 sm:pb-11 sm:pt-32">
                    <div className="mx-auto max-w-6xl">
                        <Link
                            to="/news"
                            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-500 transition-colors hover:text-orange-700"
                        >
                            <ArrowLeft size={14} />
                            Back to newsroom
                        </Link>

                        {loading ? (
                            <div className="mt-10 space-y-5">
                                <div className="h-3 w-28 animate-pulse bg-slate-200" />
                                <div className="h-10 w-3/4 animate-pulse bg-slate-200" />
                                <div className="h-4 w-1/2 animate-pulse bg-slate-200" />
                            </div>
                        ) : error || !article ? (
                            <div className="mt-10 max-w-2xl">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                    Newsroom
                                </p>

                                <h1 className="mt-3 font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
                                    Article unavailable.
                                </h1>

                                <p className="mt-4 text-sm leading-7 text-slate-500">
                                    {error || 'This article could not be found.'}
                                </p>

                                <Link
                                    to="/news"
                                    className="mt-7 inline-flex items-center gap-2 bg-brand-navy px-5 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-orange-600"
                                >
                                    <ArrowLeft size={14} />
                                    Return to newsroom
                                </Link>
                            </div>
                        ) : (
                            <div className="mt-9">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-orange-700">
                                        {article.category}
                                    </span>

                                    <span className="h-1 w-1 rounded-full bg-slate-300" />

                                    <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                        <CalendarDays size={12} />
                                        {formatNewsDate(article.publishedAt)}
                                    </span>

                                    <span className="h-1 w-1 rounded-full bg-slate-300" />

                                    <span className="text-[10px] text-slate-400">
                                        {readingTime} min read
                                    </span>
                                </div>

                                <h1 className="mt-5 max-w-5xl font-heading text-3xl font-bold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-[3.4rem]">
                                    {article.title}
                                </h1>

                                <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                                    {article.summary}
                                </p>

                                <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
                                    <div>
                                        <p className="text-xs font-bold text-brand-navy">
                                            Tribus TSG
                                        </p>

                                        <p className="mt-1 text-[9px] uppercase tracking-[0.13em] text-slate-400">
                                            The Solutions Group
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 transition-colors hover:text-orange-700"
                                    >
                                        <Share2 size={14} />
                                        Share article
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                {!loading && article && !error && (
                    <>
                        {/* Featured image and story */}
                        <section className="px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
                            <div className="mx-auto max-w-6xl">

                                <div className={`grid items-start gap-8 lg:gap-12 ${
                                    article.coverImagePath
                                        ? 'lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.15fr)]'
                                        : 'lg:grid-cols-1'
                                }`}>

                                    {/* Featured image */}
                                    {article.coverImagePath && (
                                        <div className="lg:sticky lg:top-28">
                                            <button
                                                type="button"
                                                onClick={() => setLightboxIndex(0)}
                                                aria-label="View featured photograph"
                                                className="group relative mx-auto block w-full max-w-[440px] overflow-hidden bg-white shadow-[0_12px_35px_rgba(15,23,42,0.10)] ring-1 ring-slate-200/80"
                                            >
                                                <img
                                                    src={article.coverImagePath}
                                                    alt={`${article.title} featured photograph`}
                                                    loading="eager"
                                                    decoding="async"
                                                    className="block max-h-[560px] w-full object-contain"
                                                />

                                                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-brand-navy shadow-md transition-colors group-hover:bg-orange-600 group-hover:text-white">
                                                    <ArrowUpRight size={17} />
                                                </span>
                                            </button>

                                            <p className="mt-3 text-center text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
                                                Featured photograph
                                            </p>
                                        </div>
                                    )}

                                    {/* Story */}
                                    <article className="min-w-0">
                                        <div className="mb-7 flex items-center gap-3">
                                            <span className="h-px w-8 bg-brand-gold" />

                                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                                The story
                                            </span>
                                        </div>

                                        <div className="mb-8 grid grid-cols-2 gap-5 border-y border-slate-200 py-5 sm:grid-cols-3">
                                            <div>
                                                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                                                    Published
                                                </p>
                                                <p className="mt-2 text-xs font-semibold text-brand-navy">
                                                    {formatNewsDate(article.publishedAt)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                                                    Category
                                                </p>
                                                <p className="mt-2 text-xs font-semibold text-brand-navy">
                                                    {article.category}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                                                    Reading time
                                                </p>
                                                <p className="mt-2 text-xs font-semibold text-brand-navy">
                                                    {readingTime} minutes
                                                </p>
                                            </div>
                                        </div>

                                        <div className="whitespace-pre-wrap wrap-break-word font-body text-sm leading-8 text-slate-700 sm:text-[15px] sm:leading-9">
                                            {article.content}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleShare}
                                            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors hover:text-orange-700"
                                        >
                                            <Share2 size={14} />
                                            Share this story
                                        </button>
                                    </article>
                                </div>

                                {/* Photo gallery */}
                                {article.galleryImagePaths.length > 0 && (
                                    <section className="mt-16 border-t border-slate-200 pt-10">
                                        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                                            <div>
                                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                                    Photo gallery
                                                </p>

                                                <h2 className="mt-2 font-heading text-2xl font-bold text-brand-navy">
                                                    Moments from the story.
                                                </h2>
                                            </div>

                                            <span className="flex items-center gap-2 text-[10px] text-slate-500">
                                                <Images size={15} />
                                                {article.galleryImagePaths.length} photos
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
                                            {article.galleryImagePaths.map(
                                                (imagePath, index) => (
                                                    <button
                                                        key={`${imagePath}-${index}`}
                                                        type="button"
                                                        onClick={() =>
                                                            setLightboxIndex(
                                                                galleryOffset + index,
                                                            )
                                                        }
                                                        aria-label={`View photograph ${index + 1}`}
                                                        className="group relative overflow-hidden bg-slate-100 text-left"
                                                    >
                                                        <ArticleImage
                                                            src={imagePath}
                                                            alt={`${article.title} photograph ${index + 1}`}
                                                            className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.04]"
                                                        />

                                                        <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                                                            <ArrowUpRight size={15} />
                                                        </span>
                                                    </button>
                                                ),
                                            )}
                                        </div>
                                    </section>
                                )}

                                {/* Article footer */}
                                <div className="mt-16 border-t border-slate-200 pt-8">
                                    <p className="text-xs font-bold text-brand-navy">
                                        Tribus TSG
                                    </p>

                                    <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                                        Creating value and moving progress forward.
                                    </p>

                                    <div className="mt-7 flex flex-wrap items-center gap-6">
                                        <Link
                                            to="/news"
                                            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-navy transition-colors hover:text-orange-700"
                                        >
                                            <ArrowLeft size={14} />
                                            All news
                                        </Link>

                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-orange-700 transition-colors hover:text-brand-navy"
                                        >
                                            Contact us
                                            <ArrowUpRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* More from Tribus */}
                        <section className="border-t border-slate-200 bg-white px-5 py-9 sm:px-8 sm:py-11">
                            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
                                <div>
                                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                        Keep exploring
                                    </p>

                                    <p className="mt-2 font-heading text-lg font-bold text-brand-navy sm:text-xl">
                                        More stories from Tribus TSG.
                                    </p>
                                </div>

                                <Link
                                    to="/news"
                                    className="inline-flex w-fit items-center gap-2 bg-brand-navy px-5 py-3 text-[9px] font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-orange-600"
                                >
                                    Visit newsroom
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        </section>
                    </>
                )}
            </main>

            {/* Image lightbox */}
            {lightboxIndex !== null && articleImages[lightboxIndex] && (
                <div
                    className="fixed inset-0 z-60 flex flex-col bg-[#080D18]/95 p-4 sm:p-7"
                    role="presentation"
                    onClick={() => setLightboxIndex(null)}
                >
                    <div className="flex items-center justify-between gap-4">
                        <p className="truncate text-xs text-white/70">
                            {article?.title}
                        </p>

                        <button
                            type="button"
                            onClick={() => setLightboxIndex(null)}
                            aria-label="Close image viewer"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-brand-navy"
                        >
                            <X size={19} />
                        </button>
                    </div>

                    <div
                        className="relative flex min-h-0 flex-1 items-center justify-center py-5"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Image viewer"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {articleImages.length > 1 && (
                            <button
                                type="button"
                                onClick={showPrevious}
                                aria-label="Previous image"
                                className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-navy sm:left-4 sm:h-12 sm:w-12"
                            >
                                <ChevronLeft size={22} />
                            </button>
                        )}

                        <img
                            src={articleImages[lightboxIndex].src}
                            alt={articleImages[lightboxIndex].alt}
                            className="max-h-full max-w-[calc(100%-64px)] object-contain sm:max-w-[calc(100%-120px)]"
                        />

                        {articleImages.length > 1 && (
                            <button
                                type="button"
                                onClick={showNext}
                                aria-label="Next image"
                                className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-navy sm:right-4 sm:h-12 sm:w-12"
                            >
                                <ChevronRight size={22} />
                            </button>
                        )}
                    </div>

                    <div className="flex items-center justify-center gap-3 border-t border-white/10 pt-4">
                        <span className="text-xs tabular-nums text-white/70">
                            {lightboxIndex + 1} / {articleImages.length}
                        </span>

                        <span className="h-px w-6 bg-brand-gold" />

                        <span className="text-[9px] uppercase tracking-wider text-white/40">
                            Use arrow keys to navigate
                        </span>
                    </div>
                </div>
            )}
        </>
    )
}
