import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Bell, BookOpen, ChevronLeft, ChevronRight, CircleUserRound, FileText, FolderTree, Image, LayoutDashboard, Menu, MessageSquare, Search, Settings, Users, X } from 'lucide-react'

const nav = [
  { to: '/', label: 'Ringkasan', icon: LayoutDashboard, end: true },
  { to: '/content', label: 'Konten', icon: FileText },
  { to: '/media', label: 'Media', icon: Image },
  { to: '/categories', label: 'Kategori & tag', icon: FolderTree },
  { to: '/comments', label: 'Komentar', icon: MessageSquare, badge: '3' },
  { to: '/team', label: 'Tim', icon: Users },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
]

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const closeDrawer = () => setDrawer(false)

  return <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
    <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
    <aside className={`sidebar ${drawer ? 'drawer-open' : ''}`} aria-label="Navigasi utama">
      <div className="brand-row">
        <NavLink className="brand" to="/" onClick={closeDrawer} aria-label="Stella beranda">
          <span className="brand-mark">S</span><span className="brand-name">Stella<span>.</span></span>
        </NavLink>
        <button className="icon-button drawer-close" onClick={closeDrawer} aria-label="Tutup menu"><X size={18}/></button>
      </div>
      <p className="nav-eyebrow">Ruang kerja</p>
      <nav className="nav-list">
        {nav.map(({ to, label, icon: Icon, badge, end }) => <NavLink key={to} to={to} end={end} onClick={closeDrawer} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} title={collapsed ? label : undefined}>
          <Icon size={18}/><span>{label}</span>{badge && <span className="nav-badge">{badge}</span>}
        </NavLink>)}
      </nav>
      <div className="sidebar-footer">
        <div className="workspace-card">
          <div className="avatar avatar-dark">ST</div>
          <div><strong>Stella Journal</strong><span>Ruang editorial</span></div>
        </div>
        <button className="collapse-button" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Perluas bilah sisi' : 'Ciutkan bilah sisi'}>
          {collapsed ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}<span>Ciutkan menu</span>
        </button>
      </div>
    </aside>
    {drawer && <button className="drawer-scrim" onClick={closeDrawer} aria-label="Tutup menu"/>}
    <div className="app-body">
      <header className="topbar">
        <button className="icon-button mobile-menu" onClick={() => setDrawer(true)} aria-label="Buka menu"><Menu size={20}/></button>
        <div className="global-search"><Search size={17}/><input aria-label="Cari di seluruh CMS" placeholder="Cari konten, media, atau anggota…"/><kbd>⌘ K</kbd></div>
        <div className="topbar-actions">
          <button className="icon-button notification" aria-label="Notifikasi"><Bell size={19}/><span/></button>
          <button className="profile-button"><span className="avatar">MP</span><span className="profile-copy"><strong>Maya</strong><small>Administrator</small></span><CircleUserRound size={16}/></button>
        </div>
      </header>
      <main id="main-content" className="main-content"><Outlet/></main>
    </div>
  </div>
}
