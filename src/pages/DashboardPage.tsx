import { ArrowDownRight, ArrowUpRight, CalendarDays, Eye, FilePenLine, FileText, MoreHorizontal, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { activities, authors, calendarItems, contents, dashboardStats } from '../data/mock-data'
import { PerformanceChart } from '../components/PerformanceChart'
import { Avatar, NewContentButton, PageHeader, SectionHeading, StatusBadge } from '../components/UI'

const statIcons = { content: FileText, draft: FilePenLine, published: CalendarDays, views: Eye }

export function DashboardPage() {
  return <div className="page dashboard-page">
    <PageHeader eyebrow="Sabtu, 22 Agustus 2026" title="Selamat pagi, Maya." description="Berikut denyut ruang redaksi hari ini." actions={<NewContentButton/>}/>
    <section className="stats-grid" aria-label="Statistik ringkas">{dashboardStats.map(({ label, value, detail, icon, trend }) => { const Icon = statIcons[icon]; return <article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><div className={`stat-detail ${trend}`}>{trend === 'up' ? <ArrowUpRight size={14}/> : trend === 'neutral' ? <ArrowDownRight size={14}/> : null}{detail}</div></article> })}</section>
    <div className="dashboard-main-grid">
      <section className="panel performance-panel"><SectionHeading title="Performa konten" meta="7 hari terakhir · Semua kanal"/><PerformanceChart/></section>
      <section className="panel calendar-panel"><SectionHeading title="Kalender editorial" meta="Agustus 2026" link="/content"/><div className="mini-calendar"><div className="calendar-days">{['S','S','R','K','J','S','M'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}</div><div className="calendar-grid">{Array.from({ length: 35 }, (_, index) => { const day = index - 4; const hasItem = calendarItems.some((item) => item.day === day); return <button key={index} disabled={day < 1 || day > 31} className={`${day === 22 ? 'today' : ''} ${hasItem ? 'has-event' : ''}`} aria-label={day > 0 && day <= 31 ? `${day} Agustus${hasItem ? ', ada agenda' : ''}` : undefined}>{day > 0 && day <= 31 ? day : ''}</button> })}</div></div><div className="calendar-events">{calendarItems.slice(0,3).map((item) => <div key={item.id}><time>{item.day} Agu</time><span><strong>{item.title}</strong><small>{item.type}</small></span></div>)}</div></section>
    </div>
    <div className="dashboard-lower-grid">
      <section className="panel recent-panel"><SectionHeading title="Konten terbaru" meta="Perubahan terakhir dari tim" link="/content"/><div className="compact-table-wrap"><table className="compact-table"><thead><tr><th>Judul</th><th>Status</th><th>Penulis</th><th>Diperbarui</th><th><span className="sr-only">Aksi</span></th></tr></thead><tbody>{contents.slice(0,5).map((content) => { const author = authors.find((item) => item.id === content.authorId)!; return <tr key={content.id}><td><Link to={`/content/${content.id}/edit`}><strong>{content.title}</strong><span>{content.type} · {content.category}</span></Link></td><td><StatusBadge status={content.status}/></td><td><span className="author-cell"><Avatar initials={author.initials}/>{author.name}</span></td><td className="muted-cell">{content.updatedAt}</td><td><button className="icon-button" aria-label={`Aksi untuk ${content.title}`}><MoreHorizontal size={18}/></button></td></tr>})}</tbody></table></div></section>
      <section className="panel activity-panel"><SectionHeading title="Aktivitas tim" meta="Hari ini"/><div className="activity-list">{activities.map((activity) => <div className="activity-item" key={activity.id}><Avatar initials={activity.initials}/><p><strong>{activity.actor}</strong> {activity.action} <Link to="/content">{activity.subject}</Link><time>{activity.time}</time></p><MoveUpRight size={15}/></div>)}</div></section>
    </div>
  </div>
}
