import { useEffect, useMemo, useState } from 'react'
import { CheckSquare, ChevronLeft, ChevronRight, Grid2X2, List, MoreHorizontal, Search, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { authors } from '../data/mock-data'
import { api } from '../services/api'
import type { ContentItem, ContentStatus, ContentType } from '../types'
import { Avatar, EmptyState, NewContentButton, PageHeader, StatusBadge } from '../components/UI'

export function ContentPage() {
  const [items, setItems] = useState<ContentItem[]>([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<ContentStatus | 'Semua status'>('Semua status')
  const [type, setType] = useState<ContentType | 'Semua tipe'>('Semua tipe')
  const [authorId, setAuthorId] = useState('')
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [selected, setSelected] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const limit = 6

  useEffect(() => { api.listContent({ search, status, type, authorId, page, limit }).then(({ items: data, total: count }) => { setItems(data); setTotal(count); setSelected([]) }) }, [search, status, type, authorId, page])
  useEffect(() => setPage(1), [search, status, type, authorId])
  const allSelected = items.length > 0 && selected.length === items.length
  const pageCount = Math.max(1, Math.ceil(total / limit))
  const authorMap = useMemo(() => Object.fromEntries(authors.map((author) => [author.id, author])), [])
  const toggleAll = () => setSelected(allSelected ? [] : items.map((item) => item.id))
  const toggle = (id: string) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  return <div className="page content-page">
    <PageHeader eyebrow="Pustaka editorial" title="Konten" description={`${total} tulisan dalam ruang kerja.`} actions={<NewContentButton/>}/>
    <section className="toolbar" aria-label="Filter konten">
      <label className="search-field"><Search size={16}/><span className="sr-only">Cari konten</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari judul atau ringkasan…"/></label>
      <div className="filter-group"><SlidersHorizontal size={16}/><select aria-label="Filter status" value={status} onChange={(event) => setStatus(event.target.value as typeof status)}><option>Semua status</option><option>Draf</option><option>Dalam tinjauan</option><option>Terjadwal</option><option>Terbit</option></select><select aria-label="Filter tipe" value={type} onChange={(event) => setType(event.target.value as typeof type)}><option>Semua tipe</option><option>Artikel</option><option>Esai</option><option>Berita</option><option>Panduan</option></select><select aria-label="Filter penulis" value={authorId} onChange={(event) => setAuthorId(event.target.value)}><option value="">Semua penulis</option>{authors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}</select></div>
      <div className="view-toggle"><button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="Tampilan tabel" aria-pressed={view === 'list'}><List size={17}/></button><button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Tampilan kartu" aria-pressed={view === 'grid'}><Grid2X2 size={17}/></button></div>
    </section>
    {selected.length > 0 && <div className="bulk-bar"><CheckSquare size={17}/><strong>{selected.length} dipilih</strong><button>Ubah status</button><button>Pindah kategori</button><button className="danger-text">Hapus</button><button className="icon-button" onClick={() => setSelected([])} aria-label="Batalkan pilihan">×</button></div>}
    {!items.length ? <EmptyState title="Konten tidak ditemukan" text="Ubah kata kunci atau filter untuk melihat hasil lain."/> : view === 'list' ? <div className="table-card"><table className="content-table"><thead><tr><th><label className="checkbox-target"><input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label="Pilih semua konten pada halaman ini"/></label></th><th>Judul</th><th>Status</th><th>Penulis</th><th>Diperbarui</th><th>Tayangan</th><th><span className="sr-only">Aksi</span></th></tr></thead><tbody>{items.map((item) => { const author = authorMap[item.authorId]; return <tr key={item.id} className={selected.includes(item.id) ? 'selected-row' : ''}><td><label className="checkbox-target"><input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} aria-label={`Pilih ${item.title}`}/></label></td><td><Link className="content-title-cell" to={`/content/${item.id}/edit`}><span className={`content-thumb thumb-${item.type.toLowerCase()}`}/><span><strong>{item.title}</strong><small>{item.type} · {item.category} · {item.readTime} mnt baca</small></span></Link></td><td><StatusBadge status={item.status}/></td><td><span className="author-cell"><Avatar initials={author.initials}/>{author.name}</span></td><td className="muted-cell">{item.updatedAt}</td><td className="mono-cell">{item.views ? item.views.toLocaleString('id-ID') : '—'}</td><td><button className="icon-button" aria-label={`Aksi untuk ${item.title}`}><MoreHorizontal size={18}/></button></td></tr>})}</tbody></table></div> : <div className="content-card-grid">{items.map((item) => { const author = authorMap[item.authorId]; return <article className={`content-card ${selected.includes(item.id) ? 'selected' : ''}`} key={item.id}><label className="card-checkbox"><input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)}/><span className="sr-only">Pilih {item.title}</span></label><div className={`card-art thumb-${item.type.toLowerCase()}`}><span>{item.type}</span></div><div className="content-card-body"><StatusBadge status={item.status}/><Link to={`/content/${item.id}/edit`}><h2>{item.title}</h2></Link><p>{item.excerpt}</p><div><Avatar initials={author.initials}/><span>{author.name}<small>{item.updatedAt}</small></span><strong>{item.views ? item.views.toLocaleString('id-ID') : '—'} <small>tayangan</small></strong></div></div></article>})}</div>}
    <footer className="pagination"><span>Menampilkan {(page - 1) * limit + (total ? 1 : 0)}–{Math.min(page * limit, total)} dari {total}</span><div><button disabled={page === 1} onClick={() => setPage((value) => value - 1)} aria-label="Halaman sebelumnya"><ChevronLeft size={16}/></button>{Array.from({ length: pageCount }, (_, index) => <button key={index} className={page === index + 1 ? 'active' : ''} onClick={() => setPage(index + 1)}>{index + 1}</button>)}<button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)} aria-label="Halaman berikutnya"><ChevronRight size={16}/></button></div></footer>
  </div>
}
