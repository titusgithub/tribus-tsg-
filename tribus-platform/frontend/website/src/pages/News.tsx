import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { fetchNews, formatNewsDate, type NewsArticleSummary } from '../data/news'

export default function News() {
    const [posts, setPosts] = useState<NewsArticleSummary[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()
        fetchNews(controller.signal)
            .then(setPosts)
            .catch((requestError: unknown) => {
                if (requestError instanceof Error && requestError.name === 'AbortError') return
                setError(requestError instanceof Error ? requestError.message : 'Unable to load news.')
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })
        return () => controller.abort()
    }, [])

    return (
        <>
            <PageMeta
                title="News & Updates | Tribus TSG"
                description="Read the latest news, updates and stories from Tribus TSG."
                path="/news"
            />
            <main id="main-content">
                <header className="relative isolate overflow-hidden bg-brand-navy text-white">
                    <div className="pointer-events-none absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(rgba(255,255,255,.32)_1px,transparent_1px)] bg-size-[24px_24px]" />
                    <div className="pointer-events-none absolute -right-36 -top-44 -z-10 h-130 w-130 rounded-full border border-white/10" />
                    <div className="mx-auto max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-36">
                        <p className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-white/6 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                            News &amp; updates
                        </p>
                        <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            The latest from Tribus TSG.
                        </h1>
                        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                            Updates, announcements and stories about our work across security, ICT, training and manufacturing.
                        </p>
                    </div>
                </header>
                <section className="bg-brand-light px-5 py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-9 max-w-2xl">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-700">From our team</p>
                            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">News and updates</h2>
                        </div>
                        {loading ? (
                            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">Loading news…</p>
                        ) : error ? (
                            <p className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700" role="alert">{error}</p>
                        ) : posts.length === 0 ? (
                            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
                                <h3 className="font-heading text-xl font-bold text-slate-900">No news published yet</h3>
                                <p className="mt-2 text-sm text-slate-600">Please check back soon for updates from Tribus TSG.</p>
                            </div>
                        ) : (
                            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                                {posts.map((post) => (
                                    <article className="news-photo-enter group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10" key={post.slug}>
                                        <Link className="block" to={`/news/${post.slug}`}>
                                            {post.coverImagePath ? (
                                                <img className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" src={post.coverImagePath} alt="" loading="lazy" />
                                            ) : (
                                                <div className="flex aspect-[16/9] items-end bg-gradient-to-br from-brand-navy to-slate-700 p-6 text-sm font-semibold text-white/80">Tribus TSG · {post.category}</div>
                                            )}
                                            <div className="p-6">
                                                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-800">
                                                    <span className="rounded-full bg-amber-50 px-3 py-1.5">{post.category}</span>
                                                    <span className="inline-flex items-center gap-1.5 text-slate-500"><CalendarDays size={14} />{formatNewsDate(post.publishedAt)}</span>
                                                </div>
                                                <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-slate-950 group-hover:text-amber-800">{post.title}</h3>
                                                <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">{post.summary}</p>
                                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy">Read article <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                                            </div>
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    )
}
