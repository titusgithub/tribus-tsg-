import { useEffect, useState } from 'react'
import { authenticatedFetch } from '../api'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') ?? ''

type NewsPost = {
  id: string
  title: string
  slug: string
  summary: string
  content: string
  category: string
  coverImageKey: string | null
  coverImagePath: string | null
  galleryImageKeys: string[]
  status: 'draft' | 'published'
  publishedAt: string | null
  createdAt: string
}

type ApiResult<T> = T & { message?: string }

function formatDate(value: string | null) {
  if (!value) return 'Not published'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

export default function NewsManagement({
  token,
  onTokenChange,
  canManage,
  canPublish,
}: {
  token: string
  onTokenChange: (token: string | null) => void
  canManage: boolean
  canPublish: boolean
}) {
  const [posts, setPosts] = useState<NewsPost[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [category, setCategory] = useState('Company news')
  const [content, setContent] = useState('')
  const [coverImageKey, setCoverImageKey] = useState<string | null>(null)
  const [coverImagePath, setCoverImagePath] = useState<string | null>(null)
  const [galleryImageKeys, setGalleryImageKeys] = useState<string[]>([])

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      try {
        const response = await authenticatedFetch('/api/news', token, onTokenChange, {
          headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
          signal: controller.signal,
        })
        const result = await response.json() as ApiResult<{ posts: NewsPost[] }>
        if (!response.ok) throw new Error(result.message || 'Unable to load news posts.')
        setPosts(result.posts)
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') return
        setError(requestError instanceof Error ? requestError.message : 'Unable to load news posts.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadPosts()
    return () => controller.abort()
  }, [token, refreshKey, onTokenChange])

  function resetForm() {
    setEditingId(null)
    setTitle('')
    setSummary('')
    setCategory('Company news')
    setContent('')
    setCoverImageKey(null)
    setCoverImagePath(null)
    setGalleryImageKeys([])
    setError('')
  }

  function editPost(post: NewsPost) {
    setEditingId(post.id)
    setTitle(post.title)
    setSummary(post.summary)
    setCategory(post.category)
    setContent(post.content)
    setCoverImageKey(post.coverImageKey)
    setCoverImagePath(post.coverImagePath)
    setGalleryImageKeys(post.galleryImageKeys)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function uploadImage(file: File | undefined) {
    if (!file) return
    if (!coverImageKey && galleryImageKeys.length >= 10) {
      setError('There is no room for a cover image. Remove a gallery image first.')
      return
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPEG, PNG, or WebP image.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Images must be 5 MB or smaller.')
      return
    }

    setUploading(true)
    setUploadProgress('Uploading cover image…')
    setError('')
    try {
      const response = await authenticatedFetch('/api/news/media', token, onTokenChange, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': file.type,
          Accept: 'application/json',
        },
        body: file,
      })
      const result = await response.json() as ApiResult<{
        coverImageKey: string
        coverImagePath: string
      }>
      if (!response.ok) throw new Error(result.message || 'Unable to upload the image.')
      setCoverImageKey(result.coverImageKey)
      setCoverImagePath(result.coverImagePath)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to upload the image.')
    } finally {
      setUploading(false)
      setUploadProgress('')
    }
  }

  async function uploadGalleryImages(files: File[]) {
    if (files.length === 0) return
    const currentImageCount = galleryImageKeys.length + (coverImageKey ? 1 : 0)
    if (currentImageCount + files.length > 10) {
      setError(`You can add up to 10 images per article, including the cover image.`)
      return
    }

    const invalidFile = files.find((file) => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
    if (invalidFile) {
      setError('Choose JPEG, PNG, or WebP images.')
      return
    }
    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      setError('Each gallery image must be 5 MB or smaller.')
      return
    }

    setUploading(true)
    setError('')
    try {
      for (const [index, file] of files.entries()) {
        setUploadProgress(`Uploading image ${index + 1} of ${files.length}…`)
        const response = await authenticatedFetch('/api/news/media', token, onTokenChange, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': file.type,
            Accept: 'application/json',
          },
          body: file,
        })
        const result = await response.json() as ApiResult<{
          coverImageKey: string
          coverImagePath: string
        }>
        if (!response.ok) throw new Error(result.message || `Unable to upload image ${index + 1}.`)
        setGalleryImageKeys((current) => [...current, result.coverImageKey])
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to upload gallery images.')
    } finally {
      setUploading(false)
      setUploadProgress('')
    }
  }

  async function savePost(status: NewsPost['status']) {
    if (status === 'published' && !canPublish) return

    setSaving(true)
    setError('')
    try {
      const response = await authenticatedFetch(
        `/api/news${editingId ? `/${editingId}` : ''}`,
        token,
        onTokenChange,
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            title,
            summary,
            category,
            content,
            coverImageKey,
            galleryImageKeys,
            status,
          }),
        },
      )
      const result = await response.json() as ApiResult<{ post: NewsPost }>
      if (!response.ok) throw new Error(result.message || 'Unable to save the news post.')
      resetForm()
      setLoading(true)
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to save the news post.')
    } finally {
      setSaving(false)
    }
  }

  async function deletePost(post: NewsPost) {
    if (!window.confirm(`Delete "${post.title}"? This will remove it from the website.`)) return

    setDeletingId(post.id)
    setError('')
    try {
      const response = await authenticatedFetch(`/api/news/${post.id}`, token, onTokenChange, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
      })
      const result = await response.json() as ApiResult<{ message: string }>
      if (!response.ok) throw new Error(result.message || 'Unable to delete the news post.')
      setPosts((current) => current.filter((item) => item.id !== post.id))
      if (editingId === post.id) resetForm()
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to delete the news post.')
    } finally {
      setDeletingId(null)
    }
  }

  const imageUrl = coverImagePath
    ? `${apiBaseUrl}${coverImagePath}`
    : undefined
  const imageCount = galleryImageKeys.length + (coverImageKey ? 1 : 0)

  return (
    <div className="space-y-6">
      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm" role="alert">{error}</p>}

      {canManage && (
        <form
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(27,39,54,0.045)] sm:p-7"
          onSubmit={(event) => {
            event.preventDefault()
            void savePost('draft')
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-800">News &amp; media</p>
              <h2 className="mt-2 text-lg font-bold text-[#172538]">{editingId ? 'Edit article' : 'Create an article'}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">Draft updates here, then publish them to the public website.</p>
            </div>
            {editingId && <button type="button" className="text-sm font-semibold text-slate-600 underline" onClick={resetForm}>Cancel editing</button>}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Headline
              <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} minLength={3} required />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Category
              <input className="mt-2 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={category} onChange={(event) => setCategory(event.target.value)} maxLength={80} minLength={2} required />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Cover image <span className="font-normal text-slate-500">(optional, max 5 MB)</span>
              <input className="mt-2 block w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700" type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading || saving || (!coverImageKey && galleryImageKeys.length >= 10)} onChange={(event) => void uploadImage(event.currentTarget.files?.[0])} />
            </label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Gallery images <span className="font-normal text-slate-500">(max 10 images per article including cover, 5 MB each)</span>
              <input
                className="mt-2 block w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                disabled={uploading || saving || imageCount >= 10}
                onChange={(event) => {
                  const files = Array.from(event.currentTarget.files ?? [])
                  event.currentTarget.value = ''
                  void uploadGalleryImages(files)
                }}
              />
              <span className="mt-1 block text-xs font-normal text-slate-500">{imageCount} of 10 images added. Gallery images appear on the article page.</span>
            </label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Short summary
              <textarea className="mt-2 min-h-20 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={summary} onChange={(event) => setSummary(event.target.value)} maxLength={400} minLength={10} required />
            </label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Article
              <textarea className="mt-2 min-h-52 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm leading-6 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10" value={content} onChange={(event) => setContent(event.target.value)} maxLength={50000} minLength={20} placeholder="Write the article text. Line breaks will be preserved on the website." required />
            </label>
          </div>

          {uploadProgress && <p className="mt-4 text-xs text-slate-500" role="status">{uploadProgress}</p>}

          {imageUrl && (
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-200 p-3">
              <img src={imageUrl} alt="Article cover preview" className="h-16 w-24 rounded-lg object-cover" />
              <button className="text-sm font-semibold text-red-700 underline" type="button" onClick={() => {
                setCoverImageKey(null)
                setCoverImagePath(null)
              }}>Remove image</button>
            </div>
          )}

          {galleryImageKeys.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {galleryImageKeys.map((imageKey, index) => (
                <div className="relative overflow-hidden rounded-xl border border-slate-200" key={imageKey}>
                  <img
                    src={`${apiBaseUrl}/api/news/media/public/${imageKey}`}
                    alt={`Gallery image ${index + 1}`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <button
                    className="absolute right-2 top-2 rounded-lg bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-red-700 shadow-sm"
                    type="button"
                    disabled={uploading || saving}
                    onClick={() => setGalleryImageKeys((current) => current.filter((key) => key !== imageKey))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <button className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50" type="submit" disabled={saving || uploading || (editingId !== null && posts.find((post) => post.id === editingId)?.status === 'published' && !canPublish)}>
              {saving ? 'Saving…' : 'Save draft'}
            </button>
            {canPublish && (
              <button className="rounded-xl bg-[#172a42] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#243d5c] disabled:opacity-50" type="button" disabled={saving || uploading} onClick={(event) => {
                const form = event.currentTarget.form
                if (form?.reportValidity()) {
                  void savePost('published')
                }
              }}>
                {saving ? 'Saving…' : 'Publish to website'}
              </button>
            )}
          </div>
        </form>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(27,39,54,0.045)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
          <div>
            <h2 className="text-base font-bold text-[#172538]">Articles</h2>
            <p className="mt-1 text-xs text-slate-500">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</p>
          </div>
          <button className="rounded-lg px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-50" type="button" onClick={() => {
            setLoading(true)
            setRefreshKey((current) => current + 1)
          }}>Refresh ↻</button>
        </div>
        {loading ? (
          <p className="p-7 text-sm text-slate-500">Loading articles…</p>
        ) : posts.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-slate-800">No articles yet</p>
            <p className="mt-1 text-xs text-slate-500">Create a draft above to start publishing news.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {posts.map((post) => (
              <article className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-7" key={post.id}>
                <div className="min-w-[220px] flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-slate-900">{post.title}</h3>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${post.status === 'published' ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{post.status}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">{post.summary}</p>
                  <p className="mt-2 text-xs text-slate-400">{post.category} · {formatDate(post.publishedAt || post.createdAt)} · /news/{post.slug}</p>
                </div>
                {canManage && (post.status !== 'published' || canPublish) && (
                  <div className="flex items-center gap-2">
                    <button className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50/40" type="button" onClick={() => editPost(post)}>Edit</button>
                    <button className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-bold text-red-700 shadow-sm transition hover:border-red-300 hover:bg-red-50 disabled:cursor-wait disabled:opacity-50" type="button" disabled={deletingId !== null} onClick={() => void deletePost(post)}>
                      {deletingId === post.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
