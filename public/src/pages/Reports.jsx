import { useState } from 'react'
import { Download, FileText, Calendar, Filter, Printer } from 'lucide-react'
import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
import { PageHeader, Card, StatCard } from '../components/Shared'
import { Activity, AlertTriangle, Swords, ShieldCheck } from 'lucide-react'
ChartJS.register(ArcElement,BarElement,CategoryScale,LinearScale,Tooltip,Legend)

export default function Reports() {
 const [from,setFrom]=useState('2026-11-24'); const [to,setTo]=useState('2026-11-30'); const [generated,setGenerated]=useState(false)
 const summary={labels:['Normal','Violence','Weaponized'],datasets:[{data:[28,5,3],backgroundColor:['#22C55E','#EAB308','#EF4444'],borderWidth:0}]}
 return <><PageHeader title="Reports" subtitle="Generate and export surveillance summaries" action={<button className="btn primary" onClick={()=>setGenerated(true)}><FileText size={16}/> Generate Report</button>}/>
 <Card title="Report Parameters" subtitle="Select report scope"><div className="report-filters"><label><span><Calendar size={15}/> From date</span><input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label><label><span><Calendar size={15}/> To date</span><input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label><label><span><Filter size={15}/> Report type</span><select><option>Incident summary</option><option>Camera performance</option><option>Classification analysis</option></select></label><button className="btn secondary" onClick={()=>setGenerated(true)}>Apply filters</button></div></Card>
 {generated&&<div className="report-banner"><CheckIcon/><div><strong>Report preview ready</strong><span>{from} to {to} · 36 records</span></div><button className="btn secondary"><Printer size={16}/> Print</button><button className="btn primary"><Download size={16}/> Export PDF</button></div>}
 <div className="stats-grid"><StatCard icon={Activity} label="Incidents in Period" value="36" change={`${from} – ${to}`} tone="blue"/><StatCard icon={ShieldCheck} label="Normal" value="28" tone="green"/><StatCard icon={AlertTriangle} label="Violence" value="5" tone="yellow"/><StatCard icon={Swords} label="Weaponized" value="3" tone="red"/></div>
 <div className="report-grid"><Card title="Incident Summary"><div className="chart-wrap doughnut"><Doughnut data={summary} options={{maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:'#94A3B8',usePointStyle:true}}}}}/></div></Card><Card title="Daily Incident Count"><div className="chart-wrap"><Bar data={{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{label:'Incidents',data:[5,6,4,7,6,4,4],backgroundColor:'#38BDF8',borderRadius:4}]}} options={{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:'#94A3B8'}},y:{grid:{color:'#263247'},ticks:{color:'#94A3B8'}}}}}/></div></Card></div></>
}
function CheckIcon(){return <span className="report-check">✓</span>}
