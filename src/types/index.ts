export type ContentStatus = 'Draf' | 'Dalam tinjauan' | 'Terjadwal' | 'Terbit'
export type ContentType = 'Artikel' | 'Esai' | 'Berita' | 'Panduan'
export type Role = 'Administrator' | 'Editor' | 'Penulis' | 'Kontributor'

export interface Author {
  id: string
  name: string
  initials: string
  role: Role
  email: string
  status: 'Aktif' | 'Diundang'
  lastActive: string
}

export interface ContentItem {
  id: string
  title: string
  slug: string
  excerpt: string
  body: string
  status: ContentStatus
  type: ContentType
  authorId: string
  category: string
  updatedAt: string
  publishedAt?: string
  views: number
  readTime: number
}

export interface MediaItem {
  id: string
  name: string
  type: 'Gambar' | 'Video' | 'Dokumen'
  size: string
  dimensions?: string
  uploadedAt: string
  uploadedBy: string
  usedIn: number
  palette: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  count: number
}

export interface Tag {
  id: string
  name: string
  count: number
}

export interface Comment {
  id: string
  author: string
  email: string
  content: string
  article: string
  createdAt: string
  status: 'Menunggu' | 'Disetujui' | 'Spam'
}

export interface Activity {
  id: string
  actor: string
  initials: string
  action: string
  subject: string
  time: string
}

export interface CalendarItem {
  id: string
  day: number
  title: string
  type: ContentType
}

export interface PerformancePoint {
  label: string
  views: number
  reads: number
}

export interface Paginated<T> {
  items: T[]
  total: number
}

export interface ContentQuery {
  search?: string
  status?: ContentStatus | 'Semua status'
  type?: ContentType | 'Semua tipe'
  authorId?: string
  page?: number
  limit?: number
}

export interface ContentDraft {
  title: string
  slug: string
  excerpt: string
  body: string
  status: ContentStatus
  type: ContentType
  category: string
  authorId: string
  seoTitle: string
  seoDescription: string
  featured: boolean
  publishDate?: string
  publishTime?: string
}
