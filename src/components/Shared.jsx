import { AlertTriangle, CheckCircle2, Info, Swords } from 'lucide-react'

export function PageHeader({ title, subtitle, action }) {
  return <div className="page-header"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>
}

export function StatCard({ icon: Icon, label, value, change, tone = 'blue' }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div className="stat-copy"><span>{label}</span><strong>{value}</strong>{change && <small>{change}</small>}</div></article>
}

export function StatusBadge({ classification, alert }) {
  const key = alert || (classification === 'Weaponized' ? 'red' : classification === 'Violence' ? 'yellow' : 'green')
  const Icon = key === 'yellow' ? AlertTriangle : key === 'red' || key === 'purple' ? Swords : CheckCircle2
  return <span className={`status-badge ${key}`}><Icon size={13}/>{classification}</span>
}

export function Card({ title, subtitle, action, children, className = '' }) {
  return <section className={`card ${className}`}>
    <div className="card-head"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</div>
    {children}
  </section>
}

export function EmptyState({ title = 'No records found', text = 'Try adjusting your filters or check back later.' }) {
  return <div className="empty-state"><Info size={28}/><strong>{title}</strong><span>{text}</span></div>
}
