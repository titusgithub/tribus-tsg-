const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''

type RefreshResult = {
  accessToken?: string
  message?: string
}

type TokenChangeHandler = (token: string | null) => void

let refreshRequest: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  if (!refreshRequest) {
    refreshRequest = (async () => {
      const response = await fetch(`${apiBaseUrl}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { Accept: 'application/json' },
      })
      const result = await response.json() as RefreshResult
      if (response.status === 401) return null
      if (!response.ok) throw new Error(result.message || 'Unable to renew your session.')
      if (!result.accessToken) throw new Error('The session renewal response was incomplete.')
      return result.accessToken
    })()
  }

  const pendingRequest = refreshRequest
  try {
    return await pendingRequest
  } finally {
    if (refreshRequest === pendingRequest) refreshRequest = null
  }
}

export async function authenticatedFetch(
  path: string,
  token: string,
  onTokenChange: TokenChangeHandler,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers)
  headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${apiBaseUrl}${path}`, {
    credentials: 'include',
    ...init,
    headers,
  })
  if (response.status !== 401) return response

  const renewedToken = await refreshAccessToken()
  if (!renewedToken) {
    onTokenChange(null)
    return response
  }

  onTokenChange(renewedToken)
  headers.set('Authorization', `Bearer ${renewedToken}`)
  const retriedResponse = await fetch(`${apiBaseUrl}${path}`, {
    credentials: 'include',
    ...init,
    headers,
  })
  if (retriedResponse.status === 401) onTokenChange(null)
  return retriedResponse
}
