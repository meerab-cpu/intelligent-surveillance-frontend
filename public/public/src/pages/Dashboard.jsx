import { useNavigate } from 'react-router-dom'
import { Activity, AlertTriangle, Camera, CheckCircle2, MapPin, ShieldAlert, Swords } from 'lucide-react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'
import Layout from '../layout/Layout'
import { PageHeader, StatCard, StatusBadge, Card } from '../components/Shared'
import { activityData, cameras, incidents } from '../data/sampleData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default function Dashboard() {
  const navigate = useNavigate()
  const chartData = { labels: activityData.labels, datasets: [
    { label: 'Normal', data: activityData.normal, borderColor: '#22C55E', backgroundColor: 'rgba(34,197,94,.08)', fill: true, tension: .35 },
    { label: 'Violence', data: activityData.violence, borderColor: '#EAB308', tension: .35 },
    { label: 'Weaponized', data: activityData.weaponized, borderColor: '#EF4444', tension: .35 },
  ]}
  return <>
    <PageHeader title="System Overview" subtitle="Real-time surveillance and incident monitoring" action={<button className="btn primary"><Activity size={16}/>Live View</button>}/>
    <div className="stats-grid">
      <StatCard icon={Camera} label="Active Cameras" value="3 / 4" change="1 requires attention" tone="blue"/>
      <StatCard icon={AlertTriangle} label="Today's Incidents" value="12" change="4 require review" tone="yellow"/>
      <StatCard icon={Swords} label="Weaponized Alerts" value="3" change="Current 24h" tone="red"/>
      <StatCard icon={CheckCircle2} label="System Health" value="98.7%" change="All services operational" tone="green"/>
    </div>
    <div className="dashboard-grid">
      <Card title="Activity Overview" subtitle="Incidents detected during the last 7 days" className="activity-card" action={<button className="text-btn">View analytics</button>}><div className="chart-wrap"><Line data={chartData} options={{ maintainAspectRatio:false, plugins:{legend:{position:'bottom',labels:{color:'#94A3B8',boxWidth:8,usePointStyle:true}}}, scales:{x:{grid:{color:'#263247'},ticks:{color:'#94A3B8'}},y:{grid:{color:'#263247'},ticks:{color:'#94A3B8'}}}}}/></div></Card>
      <Card title="Current Alert Summary" subtitle="Classification status"><div className="alert-summary">
        <div><span className="dot green"/><div><small>Normal</small><strong>28</strong></div></div><div><span className="dot yellow"/><div><small>Violence</small><strong>5</strong></div></div><div><span className="dot red"/><div><small>Weaponized</small><strong>3</strong></div></div>
      </div></Card>
      <Card title="Recent Incidents" subtitle="Latest detected events" className="recent-card" action={<button className="text-btn" onClick={()=>navigate('/incidents')}>View all</button>}><div className="incident-list">{incidents.slice(0,4).map(i=><button key={i.id} onClick={()=>navigate(`/incidents/${i.id}`)}><div className={`incident-icon ${i.alert}`}><ShieldAlert size={17}/></div><div className="incident-copy"><strong>{i.classification} activity detected</strong><span>{i.camera} · {i.time}</span></div><StatusBadge classification={i.classification} alert={i.alert}/></button>)}</div></Card>
      <Card title="Camera Monitoring" subtitle="Live camera status" className="camera-card"><div className="camera-status-list">{cameras.map(c=><div key={c.id}><div className="camera-mini"><Camera size={16}/></div><div><strong>{c.name}</strong><span>{c.id}</span></div><span className={c.status==='Online'?'online':'offline'}><i/> {c.status}</span></div>)}</div></Card>
    </div>
  </>
}
