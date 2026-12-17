
import { useEffect, useState } from 'react'
import {
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    Newspaper,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageMeta from '../components/PageMeta'
import {
    fetchNews,
    formatNewsDate,
    type NewsArticleSummary,
} from '../data/news'

function NewsImage({ src }: { src?: string | null }) {
    const [imageError, setImageError] = useState(false)

    return (
        <div className="relative h-full w-full overflow-hidden bg-slate-100">
            {src && !imageError ? (
                <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            ) : (
                <div className="flex h-full items-center justify-center bg-linear-to-br from-brand-navy via-slate-800 to-slate-950">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/60">
                        TRIBUS TSG
                    </span>
                </div>
            )}
        </div>
    )
}

export default function News() {
    const [posts, setPosts] = useState<NewsArticleSummary[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        fetchNews(controller.signal)
            .then(setPosts)
            .catch((requestError: unknown) => {
                if (
                    requestError instanceof Error &&
                    requestError.name === 'AbortError'
                ) {
                    return
                }

                setError(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to load news.',
                )
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            })

        return () => controller.abort()
    }, [])

    const featuredPost = posts[0]
    const remainingPosts = posts.slice(1)

    return (
        <>
            <PageMeta
                title="News & Insights | Tribus TSG"
                description="Discover the latest news, company updates, insights and stories from Tribus TSG."
                path="/news"
            />

            <main id="main-content" className="bg-[#FAFAF8]">

                {/* Newsroom introduction */}
                <header className="border-b border-slate-200 bg-white px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32">
                    <div className="mx-auto max-w-7xl">

                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                            <Link
                                to="/"
                                className="transition-colors hover:text-orange-700"
                            >
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-orange-700">
                                Newsroom
                            </span>
                        </div>

                        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                            <div className="max-w-3xl">
                                <div className="flex items-center gap-3">
                                    <span className="h-1 w-9 rounded-full bg-orange-600" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                        Stories and perspectives
                                    </span>
                                </div>

                                <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
                                    News & <span className="text-orange-600">Insights.</span>
                                </h1>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                                    Discover the latest developments, ideas and
                                    stories from the people and projects shaping
                                    Tribus TSG.
                                </p>
                            </div>

                            <div className="flex items-center gap-4 border-t border-slate-200 pt-5 lg:min-w-44 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                                    <Newspaper size={21} strokeWidth={1.6} />
                                </div>

                                <div>
                                    <p className="font-heading text-3xl font-bold leading-none text-brand-navy tabular-nums">
                                        {String(posts.length).padStart(2, '0')}
                                    </p>
                                    <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                                        Published stories
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Newsroom content */}
                <section className="px-5 py-10 sm:px-8 sm:py-14">
                    <div className="mx-auto max-w-7xl">

                        {/* Section heading */}
                        <div className="mb-7 flex items-end justify-between border-b border-slate-200 pb-4">
                            <div>
                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                    From Tribus TSG
                                </p>
                                <h2 className="mt-1.5 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
                                    Latest stories
                                </h2>
                            </div>

                            <span className="text-[10px] text-slate-400">
                                {posts.length} {posts.length === 1 ? 'article' : 'articles'}
                            </span>
                        </div>

                        {/* Loading */}
                        {loading && (
                            <div className="grid gap-6 lg:grid-cols-2">
                                <div className="h-56 animate-pulse bg-slate-200" />
                                <div className="space-y-5 py-5">
                                    <div className="h-3 w-28 animate-pulse bg-slate-200" />
                                    <div className="h-7 w-4/5 animate-pulse bg-slate-200" />
                                    <div className="h-3 w-full animate-pulse bg-slate-200" />
                                    <div className="h-3 w-3/4 animate-pulse bg-slate-200" />
                                </div>
                            </div>
                        )}

                        {/* Error */}
                        {!loading && error && (
                            <div
                                role="alert"
                                className="border border-red-200 bg-red-50 p-5 text-sm text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        {/* Empty state */}
                        {!loading && !error && posts.length === 0 && (
                            <div className="bg-white px-6 py-16 text-center">
                                <Newspaper
                                    size={30}
                                    className="mx-auto text-slate-300"
                                    strokeWidth={1.3}
                                />
                                <h2 className="mt-4 font-heading text-xl font-bold text-brand-navy">
                                    No stories published yet.
                                </h2>
                                <p className="mt-2 text-xs text-slate-500">
                                    Check back soon for the latest updates from Tribus TSG.
                                </p>
                            </div>
                        )}

                        {/* Articles */}
                        {!loading && !error && featuredPost && (
                            <>
                                {/* Featured story */}
                                <article className="group mb-12 grid overflow-hidden border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-lg sm:grid-cols-[1fr_1fr]">

                                    <Link
                                        to={`/news/${featuredPost.slug}`}
                                        aria-label={`Read ${featuredPost.title}`}
                                        className="relative block h-56 overflow-hidden bg-slate-100 sm:h-auto sm:min-h-72"
                                    >
                                        <NewsImage src={featuredPost.coverImagePath} />

                                        <span className="absolute left-4 top-4 bg-orange-600 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.15em] text-white">
                                            Featured story
                                        </span>

                                        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-navy shadow-sm transition-colors group-hover:bg-orange-600 group-hover:text-white">
                                            <ArrowUpRight size={16} />
                                        </span>
                                    </Link>

                                    <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-10">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-orange-700">
                                                {featuredPost.category}
                                            </span>

                                            <span className="h-1 w-1 rounded-full bg-slate-300" />

                                            <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                                <CalendarDays size={12} />
                                                {formatNewsDate(featuredPost.publishedAt)}
                                            </span>
                                        </div>

                                        <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-brand-navy transition-colors group-hover:text-orange-700 sm:text-2xl lg:text-3xl">
                                            {featuredPost.title}
                                        </h2>

                                        <p className="mt-3 line-clamp-3 text-xs leading-6 text-slate-500 sm:text-sm">
                                            {featuredPost.summary}
                                        </p>

                                        <Link
                                            to={`/news/${featuredPost.slug}`}
                                            className="mt-6 inline-flex w-fit items-center gap-2 bg-brand-navy px-4 py-3 text-[9px] font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-orange-600"
                                        >
                                            Read story
                                            <ArrowRight size={14} />
                                        </Link>
                                    </div>
                                </article>

                                {/* Remaining stories */}
                                {remainingPosts.length > 0 && (
                                    <section>
                                        <div className="mb-6 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="h-5 w-1 rounded-full bg-orange-600" />
                                                <h2 className="font-heading text-lg font-bold text-brand-navy">
                                                    More from Tribus
                                                </h2>
                                            </div>

                                            <span className="text-[9px] text-slate-400">
                                                {remainingPosts.length} more
                                            </span>
                                        </div>

                                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                            {remainingPosts.map((post) => (
                                                <article
                                                    key={post.slug}
                                                    className="group min-w-0 overflow-hidden border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                                                >
                                                    <Link
                                                        to={`/news/${post.slug}`}
                                                        aria-label={`Read ${post.title}`}
                                                        className="block"
                                                    >
                                                        <div className="relative h-36 overflow-hidden bg-slate-100 sm:h-40">
                                                            <NewsImage src={post.coverImagePath} />

                                                            <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-navy opacity-0 shadow-sm transition-all group-hover:opacity-100">
                                                                <ArrowUpRight size={14} />
                                                            </span>
                                                        </div>

                                                        <div className="p-4">
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <span className="text-[8px] font-bold uppercase tracking-[0.13em] text-orange-700">
                                                                    {post.category}
                                                                </span>

                                                                <span className="h-1 w-1 rounded-full bg-slate-300" />

                                                                <span className="text-[9px] text-slate-400">
                                                                    {formatNewsDate(post.publishedAt)}
                                                                </span>
                                                            </div>

                                                            <h3 className="mt-2 line-clamp-2 font-heading text-sm font-bold leading-snug text-brand-navy transition-colors group-hover:text-orange-700">
                                                                {post.title}
                                                            </h3>

                                                            <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-slate-500">
                                                                {post.summary}
                                                            </p>

                                                            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[8px] font-bold uppercase tracking-[0.13em] text-brand-navy transition-colors group-hover:text-orange-700">
                                                                Read story
                                                                <ArrowRight
                                                                    size={13}
                                                                    className="transition-transform group-hover:translate-x-1"
                                                                />
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </article>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </>
                        )}
                    </div>
                </section>

                {/* Closing section */}
                <section className="border-t border-slate-200 bg-white px-5 py-9 sm:px-8 sm:py-11">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                Tribus TSG
                            </p>

                            <h2 className="mt-2 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
                                Get to know the people behind the progress.
                            </h2>

                            <p className="mt-2 text-xs text-slate-500">
                                Discover our work, our people and what drives us.
                            </p>
                        </div>

                        <Link
                            to="/about"
                            className="inline-flex w-fit shrink-0 items-center gap-3 bg-orange-600 px-5 py-3 text-[9px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-navy"
                        >
                            Discover Tribus
                            <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}
