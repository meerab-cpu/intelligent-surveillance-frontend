import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { PageHeader, Card, StatCard } from '../components/Shared'
import { activityData, cameras } from '../data/sampleData'
import { Activity, AlertTriangle, Swords, ShieldCheck } from 'lucide-react'
ChartJS.register(ArcElement,BarElement,CategoryScale,LinearScale,PointElement,LineElement,Tooltip,Legend)

export default function Analytics() {
 const trend={labels:activityData.labels,datasets:[{label:'Incidents',data:[37,36,44,44,52,48,43],borderColor:'#38BDF8',backgroundColor:'rgba(56,189,248,.1)',fill:true,tension:.35}]}
 const doughnut={labels:['Normal','Violence','Weaponized'],datasets:[{data:[28,5,3],backgroundColor:['#22C55E','#EAB308','#EF4444'],borderWidth:0}]}
 const options={maintainAspectRatio:false,plugins:{legend:{labels:{color:'#94A3B8',boxWidth:10,usePointStyle:true}}},scales:{x:{grid:{color:'#263247'},ticks:{color:'#94A3B8'}},y:{grid:{color:'#263247'},ticks:{color:'#94A3B8'}}}}
 return <><PageHeader title="Analytics" subtitle="Incident trends and system-wide performance"/><div className="stats-grid"><StatCard icon={Activity} label="Total Incidents" value="36" change="Last 7 days" tone="blue"/><StatCard icon={ShieldCheck} label="Normal" value="28" change="77.8% of events" tone="green"/><StatCard icon={AlertTriangle} label="Violence" value="5" change="13.9% of events" tone="yellow"/><StatCard icon={Swords} label="Weaponized" value="3" change="8.3% of events" tone="red"/></div>
 <div className="analytics-grid"><Card title="Incident Trend" subtitle="All classifications"><div className="chart-wrap"><Line data={trend} options={options}/></div></Card><Card title="Classification Distribution" subtitle="Current reporting period"><div className="chart-wrap doughnut"><Doughnut data={doughnut} options={{maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:'#94A3B8',usePointStyle:true}}}}}/></div></Card>
 <Card title="Camera-wise Incidents" subtitle="Events by monitoring point"><div className="chart-wrap"><Bar data={{labels:cameras.map(c=>c.name),datasets:[{label:'Incidents',data:[12,8,10,6],backgroundColor:'#38BDF8',borderRadius:4}]}} options={options}/></div></Card><Card title="Location-based Analytics" subtitle="Recorded location activity"><div className="location-bars">{[['Main Building',12,'blue'],['Library',8,'green'],['Student Centre',10,'yellow'],['South Annex',6,'red']].map(([n,v,c])=> <div key={n}><div><strong>{n}</strong><span>{v} incidents</span></div><div className="bar"><i className={c} style={{width:`${v/12*100}%`}}/></div></div>)}</div></Card></div></>
}
