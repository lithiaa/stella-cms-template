import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ChevronRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ContentStatus } from '../types'

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return <header className="page-header"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="header-actions">{actions}</div>}</header>
}

export function Button({ variant = 'secondary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) {
  return <button {...props} className={`button button-${variant} ${className}`}/>
}

export function NewContentButton() {
  return <Link className="button button-primary" to="/content/new"><Plus size={17}/>Konten baru</Link>
}

export function StatusBadge({ status }: { status: ContentStatus | 'Aktif' | 'Diundang' | 'Menunggu' | 'Disetujui' | 'Spam' }) {
  const key = status.toLowerCase().replaceAll(' ', '-')
  return <span className={`status status-${key}`}><i aria-hidden="true"/>{status}</span>
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><strong>{title}</strong><p>{text}</p></div>
}

export function SectionHeading({ title, meta, link }: { title: string; meta?: string; link?: string }) {
  return <div className="section-heading"><div><h2>{title}</h2>{meta && <p>{meta}</p>}</div>{link && <Link className="text-link" to={link}>Lihat semua <ChevronRight size={15}/></Link>}</div>
}

export function Avatar({ initials, dark = false }: { initials: string; dark?: boolean }) {
  return <span className={`avatar ${dark ? 'avatar-dark' : ''}`}>{initials}</span>
}
