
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

function NewsImage({
    src,
    fit = 'cover',
}: {
    src?: string | null
    fit?: 'cover' | 'contain'
}) {
    const [imageError, setImageError] = useState(false)

    useEffect(() => {
        setImageError(false)
    }, [src])

    return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-100">
            {src && !imageError ? (
                <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className={
                        fit === 'contain'
                            ? 'block max-h-[430px] max-w-full object-contain'
                            : 'h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]'
                    }
                />
            ) : (
                <div className="flex h-full min-h-48 w-full items-center justify-center bg-linear-to-br from-brand-navy via-slate-800 to-slate-950">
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

            <main id="main-content" className="bg-[#F7F7F4]">

                {/* Newsroom header */}
                <header className="border-b border-slate-200/80 bg-white px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32">
                    <div className="mx-auto max-w-7xl">

                        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                            <Link
                                to="/"
                                className="transition-colors hover:text-orange-700"
                            >
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-orange-700">Newsroom</span>
                        </div>

                        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                            <div className="max-w-3xl">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 bg-orange-600" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                        Stories, updates & perspectives
                                    </span>
                                </div>

                                <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-brand-navy sm:text-5xl lg:text-[3.8rem]">
                                    News & <span className="text-orange-600">Insights.</span>
                                </h1>

                                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                                    The latest developments, ideas and stories
                                    from the people and projects shaping
                                    safety, security and resilience.
                                </p>
                            </div>

                            <div className="flex items-center gap-4 border-t border-slate-200 pt-5 lg:min-w-40 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                                <Newspaper
                                    size={25}
                                    strokeWidth={1.4}
                                    className="text-orange-600"
                                />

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

                {/* News content */}
                <section className="px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
                    <div className="mx-auto max-w-7xl">

                        <div className="mb-7 flex items-end justify-between border-b border-slate-200 pb-4">
                            <div>
                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                    The latest
                                </p>
                                <h2 className="mt-1.5 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
                                    From Tribus TSG
                                </h2>
                            </div>

                            <span className="text-[10px] text-slate-400">
                                {posts.length} {posts.length === 1 ? 'article' : 'articles'}
                            </span>
                        </div>

                        {/* Loading */}
                        {loading && (
                            <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
                                <div className="h-80 animate-pulse bg-slate-200" />
                                <div className="flex flex-col justify-center gap-5 py-5">
                                    <div className="h-3 w-28 animate-pulse bg-slate-200" />
                                    <div className="h-8 w-4/5 animate-pulse bg-slate-200" />
                                    <div className="h-3 w-full animate-pulse bg-slate-200" />
                                    <div className="h-3 w-3/4 animate-pulse bg-slate-200" />
                                </div>
                            </div>
                        )}

                        {/* Error */}
                        {!loading && error && (
                            <div
                                role="alert"
                                className="border-l-2 border-red-500 bg-white px-5 py-5 text-sm text-red-700"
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
                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    Check back soon for the latest updates from Tribus TSG.
                                </p>
                            </div>
                        )}

                        {/* Articles */}
                        {!loading && !error && featuredPost && (
                            <>
                                {/* Featured article */}
                                <article className="grid items-center gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:pb-14">

                                    {/* Featured image */}
                                    <Link
                                        to={`/news/${featuredPost.slug}`}
                                        aria-label={`Read ${featuredPost.title}`}
                                        className="group relative flex min-h-[260px] items-center justify-center overflow-hidden bg-slate-100 p-3 sm:min-h-[340px] lg:min-h-[380px] lg:p-4"
                                    >
                                        <NewsImage
                                            src={featuredPost.coverImagePath}
                                            fit="contain"
                                        />

                                        <span className="absolute left-5 top-5 bg-orange-600 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.15em] text-white">
                                            Featured story
                                        </span>

                                        <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-navy shadow-sm transition-colors group-hover:bg-orange-600 group-hover:text-white">
                                            <ArrowUpRight size={17} />
                                        </span>
                                    </Link>

                                    {/* Featured story details */}
                                    <div className="flex flex-col justify-center py-2 lg:py-6">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-orange-700">
                                                {featuredPost.category}
                                            </span>

                                            <span className="h-1 w-1 rounded-full bg-slate-300" />

                                            <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                                <CalendarDays size={12} />
                                                {formatNewsDate(featuredPost.publishedAt)}
                                            </span>
                                        </div>

                                        <h2 className="mt-5 max-w-xl font-heading text-2xl font-bold leading-tight text-brand-navy transition-colors group-hover:text-orange-700 sm:text-3xl lg:text-[2.5rem]">
                                            {featuredPost.title}
                                        </h2>

                                        <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-[15px] sm:leading-8">
                                            {featuredPost.summary}
                                        </p>

                                        <Link
                                            to={`/news/${featuredPost.slug}`}
                                            className="mt-7 inline-flex w-fit items-center gap-3 border-b border-orange-600 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-navy transition-colors hover:text-orange-700"
                                        >
                                            Read full story
                                            <ArrowRight size={15} />
                                        </Link>
                                    </div>
                                </article>

                                {/* More articles */}
                                {remainingPosts.length > 0 && (
                                    <section className="mt-12 pt-2 lg:mt-14">
                                        <div className="mb-7 flex items-center justify-between">
                                            <div>
                                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                                    Explore more
                                                </p>
                                                <h2 className="mt-1.5 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
                                                    More from Tribus
                                                </h2>
                                            </div>

                                            <span className="text-[10px] text-slate-400">
                                                {remainingPosts.length} more {remainingPosts.length === 1 ? 'story' : 'stories'}
                                            </span>
                                        </div>

                                        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                            {remainingPosts.map((post) => (
                                                <article
                                                    key={post.slug}
                                                    className="group min-w-0"
                                                >
                                                    <Link
                                                        to={`/news/${post.slug}`}
                                                        aria-label={`Read ${post.title}`}
                                                        className="block"
                                                    >
                                                        <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                                                            <NewsImage src={post.coverImagePath} />

                                                            <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-navy opacity-0 shadow-sm transition-all group-hover:opacity-100">
                                                                <ArrowUpRight size={14} />
                                                            </span>
                                                        </div>

                                                        <div className="pt-4">
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <span className="text-[8px] font-bold uppercase tracking-[0.13em] text-orange-700">
                                                                    {post.category}
                                                                </span>

                                                                <span className="h-1 w-1 rounded-full bg-slate-300" />

                                                                <span className="text-[9px] text-slate-400">
                                                                    {formatNewsDate(post.publishedAt)}
                                                                </span>
                                                            </div>

                                                            <h3 className="mt-2 line-clamp-2 font-heading text-base font-bold leading-snug text-brand-navy transition-colors group-hover:text-orange-700">
                                                                {post.title}
                                                            </h3>

                                                            <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-500">
                                                                {post.summary}
                                                            </p>

                                                            <div className="mt-4 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.13em] text-brand-navy transition-colors group-hover:text-orange-700">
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

                {/* Closing CTA */}
                <section className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8 sm:py-12">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700">
                                Get to know Tribus
                            </p>

                            <h2 className="mt-2 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
                                The people and purpose behind the progress.
                            </h2>

                            <p className="mt-2 text-xs leading-6 text-slate-500">
                                Discover our capabilities, our values and the work we do.
                            </p>
                        </div>

                        <Link
                            to="/about"
                            className="inline-flex w-fit shrink-0 items-center gap-3 bg-brand-navy px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-orange-600"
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
