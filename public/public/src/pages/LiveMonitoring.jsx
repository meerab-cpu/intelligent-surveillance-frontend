import { useState } from 'react'
import { Camera, MapPin, Radio, Volume2, Maximize2, Pause, RotateCcw } from 'lucide-react'
import { PageHeader, Card, StatusBadge } from '../components/Shared'
import { cameras, incidents } from '../data/sampleData'

export default function LiveMonitoring() {
  const [selected, setSelected] = useState(cameras[0])
  return <>
    <PageHeader title="Live Monitoring" subtitle="Real-time camera surveillance" action={<span className="live-indicator"><i/> Live System</span>}/>
    <div className="live-grid"><Card title="Camera Feed" subtitle={`${selected.name} · ${selected.id}`} action={<div className="feed-actions"><button><Volume2 size={16}/></button><button><Maximize2 size={16}/></button></div>} className="feed-card">
      <div className="video-feed"><div className="feed-grid"/><div className="camera-reticle"><span/><span/><span/><span/></div><div className="feed-label"><Radio size={14}/> LIVE <b>{selected.id}</b></div><div className="feed-time">2026-11-30 14:32:18</div><div className="feed-placeholder"><Camera size={46}/><strong>Live video preview</strong><span>Camera stream will appear here when connected</span></div></div>
      <div className="feed-controls"><button><Pause size={16}/> Pause</button><button><RotateCcw size={16}/> Reconnect</button></div>
    </Card>
    <div className="live-side"><Card title="Camera Selection"><div className="camera-select-list">{cameras.map(c=><button key={c.id} className={selected.id===c.id?'active':''} onClick={()=>setSelected(c)}><Camera size={17}/><div><strong>{c.name}</strong><span>{c.site}</span></div><i className={c.status==='Online'?'online-dot':'offline-dot'}/></button>)}</div></Card>
    <Card title="Current AI Alert"><div className="current-alert"><StatusBadge classification="Weaponized" alert="red"/><p>Weapon-like object detected near the monitored area.</p><small>Camera: {selected.name}</small></div></Card></div></div>
    <div className="live-bottom"><Card title="Alert History" subtitle="Most recent events"><div className="compact-table">{incidents.slice(0,4).map(i=><div key={i.id}><StatusBadge {...i}/><strong>{i.camera}</strong><span>{i.date} · {i.time}</span></div>)}</div></Card><Card title="Camera Location"><div className="location-detail"><MapPin size={20}/><div><strong>{selected.site}</strong><span>{selected.floor} · {selected.area}</span><small>{selected.latitude ? `${selected.latitude}, ${selected.longitude}` : 'Location unavailable'}</small></div></div></Card></div>
  </>
}
