import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Activity, BarChart3, Bell, Camera, ChevronLeft, ChevronRight, FileText, LayoutDashboard, MapPin, Menu, Search, ShieldCheck, Video } from 'lucide-react'

const links = [
  ['/', 'Dashboard', LayoutDashboard], ['/live', 'Live Monitoring', Camera], ['/analysis', 'Video Analysis', Video], ['/incidents', 'Incident History', Activity], ['/analytics', 'Analytics', BarChart3], ['/reports', 'Reports', FileText], ['/locations', 'Camera Locations', MapPin],
]

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const title = links.find(([path]) => path === location.pathname)?.[1] || 'Incident Details'

  return <div className={`app-shell ${collapsed ? 'collapsed' : ''}`}>
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><ShieldCheck size={22}/></div>{!collapsed && <div><strong>Sentinel AI</strong><span>Surveillance</span></div>}</div>
      <nav>{links.map(([path, label, Icon]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMobileOpen(false)}><Icon size={19}/><span>{label}</span></NavLink>)}</nav>
      <button className="collapse-btn" onClick={() => setCollapsed(v => !v)}>{collapsed ? <ChevronRight/> : <ChevronLeft/>}</button>
    </aside>
    <div className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="mobile-menu" onClick={() => setMobileOpen(v => !v)}><Menu size={20}/></button><div><span>Operations</span><strong>{title}</strong></div></div>
        <div className="topbar-actions"><div className="search-box"><Search size={16}/><input aria-label="Global search" placeholder="Search incidents, cameras..."/></div><button className="icon-btn" aria-label="Notifications"><Bell size={19}/><i/></button><div className="profile"><div className="avatar">AS</div><div><strong>Admin User</strong><span>Administrator</span></div></div></div>
      </header>
      <main className="content"><Outlet/></main>
    </div>
  </div>
}
