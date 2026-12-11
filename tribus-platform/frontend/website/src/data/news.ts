const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''

export type NewsArticleSummary = {
    title: string
    slug: string
    summary: string
    category: string
    coverImagePath: string | null
    publishedAt: string
}

export type NewsArticle = NewsArticleSummary & {
    content: string
    galleryImagePaths: string[]
}

type ApiResult<T> = T & { message?: string }

function withApiOrigin(path: string | null) {
    return path ? `${apiBaseUrl}${path}` : null
}

export async function fetchNews(signal?: AbortSignal): Promise<NewsArticleSummary[]> {
    const response = await fetch(`${apiBaseUrl}/api/public/news`, {
        headers: { Accept: 'application/json' },
        signal,
    })
    const result = await response.json() as ApiResult<{ posts: NewsArticleSummary[] }>
    if (!response.ok) throw new Error(result.message || 'Unable to load news.')
    return result.posts.map((post) => ({
        ...post,
        coverImagePath: withApiOrigin(post.coverImagePath),
    }))
}

export async function fetchNewsArticle(slug: string, signal?: AbortSignal): Promise<NewsArticle> {
    const response = await fetch(`${apiBaseUrl}/api/public/news/${encodeURIComponent(slug)}`, {
        headers: { Accept: 'application/json' },
        signal,
    })
    const result = await response.json() as ApiResult<{
        post: NewsArticleSummary & { content: string; galleryImageKeys: string[] }
    }>
    if (!response.ok) throw new Error(result.message || 'Unable to load this article.')
    return {
        ...result.post,
        coverImagePath: withApiOrigin(result.post.coverImagePath),
        galleryImagePaths: result.post.galleryImageKeys.map((key) =>
            `${apiBaseUrl}/api/news/media/public/${key}`
        ),
    }
}

export function formatNewsDate(value: string) {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return 'Date unavailable'
    return new Intl.DateTimeFormat(undefined, {
        dateStyle: 'long',
    }).format(date)
}
