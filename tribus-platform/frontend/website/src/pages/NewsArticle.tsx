import { useEffect, useState } from 'react'
import { ArrowLeft, CalendarDays } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { fetchNewsArticle, formatNewsDate, type NewsArticle as NewsArticleData } from '../data/news'

export default function NewsArticle() {
    const { slug = '' } = useParams()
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

    return (
        <>
            <PageMeta
                title={article ? `${article.title} | Tribus TSG` : 'News article | Tribus TSG'}
                description={article?.summary ?? 'Read the latest news and updates from Tribus TSG.'}
                path={`/news/${slug}`}
                noindex={!article}
            />
            <main id="main-content" className="min-h-[65vh] bg-brand-light px-5 pb-20 pt-32 sm:pt-36">
                <article className="mx-auto max-w-4xl">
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
                                <img className="mt-8 max-h-[34rem] w-full rounded-3xl object-cover shadow-lg" src={article.coverImagePath} alt="" />
                            )}
                            {article.galleryImagePaths.length > 0 && (
                                <section className="mt-9" aria-label="Article image gallery">
                                    <h2 className="mb-4 font-heading text-xl font-bold text-slate-950">Photo gallery</h2>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        {article.galleryImagePaths.map((imagePath, index) => (
                                            <img
                                                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
                                                src={imagePath}
                                                alt={`${article.title} photo ${index + 1}`}
                                                loading="lazy"
                                                key={imagePath}
                                            />
                                        ))}
                                    </div>
                                </section>
                            )}
                            <div className="mt-9 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                                <p className="whitespace-pre-wrap text-base leading-8 text-slate-700">{article.content}</p>
                            </div>
                        </>
                    )}
                </article>
            </main>
        </>
    )
}
