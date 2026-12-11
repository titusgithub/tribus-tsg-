const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''

export type CareerOpeningSummary = {
    id: string
    slug: string
    title: string
    department: string
    location: string
    employmentType: string
    applicationDeadline: string | null
    publishedAt: string
}

export type CareerOpening = CareerOpeningSummary & {
    description: string
    requirements: string
}

type ApiResult<T> = T & { message?: string }

export async function fetchCareerOpenings(signal?: AbortSignal): Promise<CareerOpeningSummary[]> {
    const response = await fetch(`${apiBaseUrl}/api/public/careers`, {
        headers: { Accept: 'application/json' },
        signal,
    })
    const result = await response.json() as ApiResult<{ openings: CareerOpeningSummary[] }>
    if (!response.ok) throw new Error(result.message || 'Unable to load current opportunities.')
    return result.openings
}

export async function fetchCareerOpening(slug: string, signal?: AbortSignal): Promise<CareerOpening> {
    const response = await fetch(`${apiBaseUrl}/api/public/careers/${encodeURIComponent(slug)}`, {
        headers: { Accept: 'application/json' },
        signal,
    })
    const result = await response.json() as ApiResult<{ opening: CareerOpening }>
    if (!response.ok) throw new Error(result.message || 'Unable to load this position.')
    return result.opening
}

export function formatCareerDate(value: string | null) {
    if (!value) return 'Open until filled'
    const date = new Date(`${value.slice(0, 10)}T00:00:00`)
    if (Number.isNaN(date.getTime())) return 'Date unavailable'
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date)
}
