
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

    return (
        <div className={`overflow-hidden bg-slate-100 ${className}`}>
            {failed ? (
                <div className="flex h-full min-h-32 items-center justify-center bg-slate-100">
                    <span className="text-xs font-semibold tracking-widest text-slate-400">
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

            return (
                current - 1 + articleImages.length
            ) % articleImages.length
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

    // Keyboard controls and background scroll lock for gallery.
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

            <main
                id="main-content"
                className="min-h-screen bg-[#FAFAF8]"
            >
                {/* Article heading */}
                <section className="px-5 pb-7 pt-28 sm:px-8 sm:pb-9 sm:pt-32">
                    <div className="mx-auto max-w-5xl">

                        <Link
                            to="/news"
                            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-orange-700"
                        >
                            <ArrowLeft size={14} />
                            Back to newsroom
                        </Link>

                        {loading ? (
                            <div className="mt-9 space-y-4">
                                <div className="h-3 w-24 animate-pulse bg-slate-200" />
                                <div className="h-10 w-3/4 animate-pulse bg-slate-200" />
                                <div className="h-4 w-1/2 animate-pulse bg-slate-200" />
                            </div>
                        ) : error || !article ? (
                            <div className="mt-9">
                                <h1 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
                                    Article unavailable
                                </h1>

                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                    {error || 'This article could not be found.'}
                                </p>

                                <Link
                                    to="/news"
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-700 hover:text-brand-navy"
                                >
                                    <ArrowLeft size={15} />
                                    Return to newsroom
                                </Link>
                            </div>
                        ) : (
                            <div className="mt-9">

                                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                    <span className="font-semibold uppercase tracking-wider text-orange-700">
                                        {article.category}
                                    </span>

                                    <span className="h-1 w-1 rounded-full bg-slate-300" />

                                    <span className="flex items-center gap-1.5">
                                        <CalendarDays size={13} />
                                        {formatNewsDate(article.publishedAt)}
                                    </span>

                                    <span className="h-1 w-1 rounded-full bg-slate-300" />

                                    <span>
                                        {readingTime} min read
                                    </span>
                                </div>

                                <h1 className="mt-5 max-w-4xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                                    {article.title}
                                </h1>

                                <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                                    {article.summary}
                                </p>

                                <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5">
                                    <div>
                                        <p className="text-xs font-semibold text-brand-navy">
                                            Tribus TSG
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-400">
                                            The Solutions Group
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-orange-700"
                                    >
                                        <Share2 size={14} />
                                        Share
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {!loading && article && !error && (
                    <>
                        {/* Featured image */}
                        {article.coverImagePath && (
                            <section className="px-5 pt-2 sm:px-8 sm:pt-3">
                                <div className="mx-auto max-w-5xl">
                                    <button
                                        type="button"
                                        onClick={() => setLightboxIndex(0)}
                                        aria-label="View featured photograph"
                                        className="group relative block w-full overflow-hidden rounded-sm text-left"
                                    >
                                        <ArticleImage
                                            src={article.coverImagePath}
                                            alt={`${article.title} featured photograph`}
                                            className="h-56 w-full sm:h-80 lg:h-96"
                                        />

                                        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-navy opacity-0 shadow-sm transition-all group-hover:opacity-100">
                                            <ArrowUpRight size={17} />
                                        </span>
                                    </button>
                                </div>
                            </section>
                        )}

                        {/* Article body */}
                        <section className="px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
                            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-16">

                                {/* Article information */}
                                <aside className="hidden lg:block">
                                    <div className="sticky top-28 border-t border-brand-gold pt-5">
                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                            Published
                                        </p>

                                        <p className="mt-2 text-xs font-medium text-brand-navy">
                                            {formatNewsDate(article.publishedAt)}
                                        </p>

                                        <div className="mt-6">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Category
                                            </p>

                                            <p className="mt-2 text-xs font-medium text-brand-navy">
                                                {article.category}
                                            </p>
                                        </div>

                                        <div className="mt-6">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Reading time
                                            </p>

                                            <p className="mt-2 text-xs font-medium text-brand-navy">
                                                {readingTime} minutes
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleShare}
                                            className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-orange-700"
                                        >
                                            <Share2 size={13} />
                                            Share
                                        </button>
                                    </div>
                                </aside>

                                {/* Main content */}
                                <article className="min-w-0">
                                    <div className="mb-6 flex items-center gap-3">
                                        <span className="h-px w-8 bg-brand-gold" />

                                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-700">
                                            The story
                                        </span>
                                    </div>

                                    <div className="max-w-3xl whitespace-pre-wrap break-words font-body text-sm leading-8 text-slate-700 sm:text-[15px] sm:leading-9">
                                        {article.content}
                                    </div>

                                    {/* Photo gallery */}
                                    {article.galleryImagePaths.length > 0 && (
                                        <section className="mt-16 border-t border-slate-200 pt-10">
                                            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                                                <div>
                                                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-700">
                                                        Photo gallery
                                                    </p>

                                                    <h2 className="mt-2 font-heading text-2xl font-bold text-brand-navy">
                                                        Moments from the story
                                                    </h2>
                                                </div>

                                                <span className="flex items-center gap-2 text-xs text-slate-500">
                                                    <Images size={15} />
                                                    {article.galleryImagePaths.length} photos
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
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
                                                            className="group relative overflow-hidden rounded-sm bg-slate-100 text-left"
                                                        >
                                                            <ArticleImage
                                                                src={imagePath}
                                                                alt={`${article.title} photograph ${index + 1}`}
                                                                className="h-36 w-full transition-transform duration-500 group-hover:scale-105 sm:h-48"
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

                                    {/* Article closing */}
                                    <div className="mt-16 border-t border-slate-200 pt-8">
                                        <p className="text-xs font-semibold text-brand-navy">
                                            Tribus TSG
                                        </p>

                                        <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                                            Creating value and moving progress forward.
                                        </p>

                                        <div className="mt-7 flex flex-wrap items-center gap-5">
                                            <Link
                                                to="/news"
                                                className="inline-flex items-center gap-2 text-xs font-semibold text-brand-navy transition-colors hover:text-orange-700"
                                            >
                                                <ArrowLeft size={14} />
                                                Back to all news
                                            </Link>

                                            <Link
                                                to="/contact"
                                                className="inline-flex items-center gap-2 text-xs font-semibold text-orange-700 transition-colors hover:text-brand-navy"
                                            >
                                                Contact us
                                                <ArrowUpRight size={14} />
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        </section>

                        {/* More news */}
                        <section className="border-t border-slate-200 bg-white px-5 py-8 sm:px-8">
                            <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-orange-700">
                                        Explore more
                                    </p>

                                    <p className="mt-1 font-heading text-lg font-bold text-brand-navy">
                                        More stories from Tribus TSG
                                    </p>
                                </div>

                                <Link
                                    to="/news"
                                    className="inline-flex items-center gap-2 text-xs font-semibold text-brand-navy transition-colors hover:text-orange-700"
                                >
                                    Visit newsroom
                                    <ArrowRight size={15} />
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
