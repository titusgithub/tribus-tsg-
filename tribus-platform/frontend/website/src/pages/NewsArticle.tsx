import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, X } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { fetchNewsArticle, formatNewsDate, type NewsArticle as NewsArticleData } from '../data/news'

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
        fetchNewsArticle(slug, controller.signal)
            .then((article) => setResult({ slug, article, error: '' }))
            .catch((requestError: unknown) => {
                if (requestError instanceof Error && requestError.name === 'AbortError') return
                setResult({
                    slug,
                    article: null,
                    error: requestError instanceof Error ? requestError.message : 'Unable to load this article.',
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
            ...(article.coverImagePath ? [{ src: article.coverImagePath, alt: `${article.title} cover photo` }] : []),
            ...article.galleryImagePaths.map((src, index) => ({
                src,
                alt: `${article.title} photo ${index + 1}`,
            })),
        ]
        : []

    useEffect(() => {
        if (lightboxIndex === null) return

        const previousOverflow = document.body.style.overflow
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setLightboxIndex(null)
            if (event.key === 'ArrowLeft' && articleImages.length > 1) {
                setLightboxIndex((current) => current === null ? current : (current - 1 + articleImages.length) % articleImages.length)
            }
            if (event.key === 'ArrowRight' && articleImages.length > 1) {
                setLightboxIndex((current) => current === null ? current : (current + 1) % articleImages.length)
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
                title={article ? `${article.title} | Tribus TSG` : 'News article | Tribus TSG'}
                description={article?.summary ?? 'Read the latest news and updates from Tribus TSG.'}
                path={`/news/${slug}`}
                noindex={!article}
            />
            <main id="main-content" className="min-h-[65vh] bg-brand-light px-5 pb-16 pt-32 sm:pt-36">
                <article className="mx-auto max-w-3xl">
                    <Link to="/news" className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition hover:text-amber-800">
                        <ArrowLeft size={16} /> All news
                    </Link>
                    {loading ? (
                        <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">Loading article…</p>
                    ) : error || !article ? (
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8">
                            <h1 className="font-heading text-2xl font-bold text-slate-950">Article unavailable</h1>
                            <p className="mt-3 text-sm text-slate-600">{error || 'This article could not be found.'}</p>
                        </div>
                    ) : (
                        <>
                            <header className="mt-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">{article.category}</p>
                                <h1 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">{article.title}</h1>
                                <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{article.summary}</p>
                                <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-500"><CalendarDays size={16} />{formatNewsDate(article.publishedAt)}</p>
                            </header>
                            {article.coverImagePath && (
                                <div className="mx-auto mt-7 max-w-xl">
                                    <button
                                        className="news-photo-enter group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-950 shadow-md transition-shadow duration-300 hover:shadow-xl"
                                        type="button"
                                        aria-label="View full-size cover photo"
                                        onClick={() => setLightboxIndex(0)}
                                    >
                                        <img className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" src={article.coverImagePath} alt="" />
                                        <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white">View full photo</span>
                                    </button>
                                </div>
                            )}
                            {article.galleryImagePaths.length > 0 && (
                                <section className="mt-8" aria-label="Article image gallery">
                                    <h2 className="mb-4 font-heading text-xl font-bold text-slate-950">Photo gallery</h2>
                                    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                                        {article.galleryImagePaths.map((imagePath, index) => (
                                            <button
                                                className="news-photo-enter group relative overflow-hidden rounded-xl bg-slate-950 text-left shadow-sm transition-shadow duration-300 hover:shadow-lg"
                                                type="button"
                                                aria-label={`View photo ${index + 1} full size`}
                                                onClick={() => setLightboxIndex((article.coverImagePath ? 1 : 0) + index)}
                                                key={imagePath}
                                            >
                                                <img
                                                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                    src={imagePath}
                                                    alt={`${article.title} photo ${index + 1}`}
                                                    loading="lazy"
                                                />
                                                <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white">{index + 1} / {article.galleryImagePaths.length}</span>
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            )}
                            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                <p className="whitespace-pre-wrap text-base leading-8 text-slate-700">{article.content}</p>
                            </div>
                        </>
                    )}
                </article>
            </main>
            {lightboxIndex !== null && articleImages[lightboxIndex] && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/95 p-4 sm:p-8"
                    role="presentation"
                    onClick={() => setLightboxIndex(null)}
                >
                    <div
                        className="relative flex h-full w-full max-w-7xl flex-col items-center justify-center"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Photo viewer"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button className="absolute right-0 top-0 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20" type="button" aria-label="Close photo viewer" onClick={() => setLightboxIndex(null)}>
                            <X size={22} />
                        </button>
                        {articleImages.length > 1 && (
                            <button
                                className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                                type="button"
                                aria-label="Previous photo"
                                onClick={() => setLightboxIndex((current) => current === null ? current : (current - 1 + articleImages.length) % articleImages.length)}
                            >
                                <ArrowLeft size={22} />
                            </button>
                        )}
                        <img
                            className="max-h-[calc(100vh-9rem)] max-w-full object-contain"
                            src={articleImages[lightboxIndex].src}
                            alt={articleImages[lightboxIndex].alt}
                        />
                        <p className="mt-4 text-sm text-white/80" aria-live="polite">
                            {lightboxIndex + 1} of {articleImages.length}
                        </p>
                        {articleImages.length > 1 && (
                            <button
                                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                                type="button"
                                aria-label="Next photo"
                                onClick={() => setLightboxIndex((current) => current === null ? current : (current + 1) % articleImages.length)}
                            >
                                <ArrowRight size={22} />
                            </button>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}
