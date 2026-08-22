import { authors, categories, comments, contents, media, tags } from '../data/mock-data'
import type { Author, Category, Comment, ContentDraft, ContentItem, ContentQuery, MediaItem, Paginated, Tag } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '')
const useMock = !API_BASE_URL || API_BASE_URL === 'mock'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (useMock) throw new Error('Mock fallback harus ditangani oleh fungsi pemanggil.')
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!response.ok) throw new Error(`API ${response.status}: ${response.statusText}`)
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const api = {
  async listContent(query: ContentQuery = {}): Promise<Paginated<ContentItem>> {
    if (!useMock) return request(`/content?${new URLSearchParams(Object.entries(query).filter(([, value]) => value != null).map(([key, value]) => [key, String(value)])).toString()}`)
    const filtered = contents.filter((item) =>
      (!query.search || `${item.title} ${item.excerpt}`.toLowerCase().includes(query.search.toLowerCase())) &&
      (!query.status || query.status === 'Semua status' || item.status === query.status) &&
      (!query.type || query.type === 'Semua tipe' || item.type === query.type) &&
      (!query.authorId || item.authorId === query.authorId))
    const page = query.page ?? 1
    const limit = query.limit ?? 6
    return Promise.resolve({ items: filtered.slice((page - 1) * limit, page * limit), total: filtered.length })
  },
  async getContent(id: string): Promise<ContentItem> {
    if (!useMock) return request(`/content/${id}`)
    const item = contents.find((content) => content.id === id)
    if (!item) throw new Error('Konten tidak ditemukan')
    return Promise.resolve(item)
  },
  async createContent(draft: ContentDraft): Promise<ContentItem> {
    if (!useMock) return request('/content', { method: 'POST', body: JSON.stringify(draft) })
    return Promise.resolve({ ...draft, id: crypto.randomUUID(), views: 0, readTime: Math.max(1, Math.ceil(draft.body.split(/\s+/).length / 200)), updatedAt: new Date().toLocaleDateString('id-ID') })
  },
  async updateContent(id: string, draft: ContentDraft): Promise<ContentItem> {
    if (!useMock) return request(`/content/${id}`, { method: 'PUT', body: JSON.stringify(draft) })
    const current = await this.getContent(id)
    return { ...current, ...draft, updatedAt: new Date().toLocaleDateString('id-ID') }
  },
  async deleteContent(id: string): Promise<void> {
    if (!useMock) return request(`/content/${id}`, { method: 'DELETE' })
    return Promise.resolve()
  },
  async listMedia(): Promise<MediaItem[]> { return useMock ? Promise.resolve(media) : request('/media') },
  async listCategories(): Promise<Category[]> { return useMock ? Promise.resolve(categories) : request('/categories') },
  async listTags(): Promise<Tag[]> { return useMock ? Promise.resolve(tags) : request('/tags') },
  async listComments(): Promise<Comment[]> { return useMock ? Promise.resolve(comments) : request('/comments') },
  async updateComment(id: string, status: Comment['status']): Promise<Comment> {
    if (!useMock) return request(`/comments/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
    const comment = comments.find((item) => item.id === id)
    if (!comment) throw new Error('Komentar tidak ditemukan')
    return { ...comment, status }
  },
  async listTeam(): Promise<Author[]> { return useMock ? Promise.resolve(authors) : request('/team') },
}

export { useMock }
