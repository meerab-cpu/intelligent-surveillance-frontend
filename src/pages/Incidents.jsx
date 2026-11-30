import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import { PageHeader, Card, StatusBadge, EmptyState } from '../components/Shared'
import { incidents } from '../data/sampleData'

export default function Incidents() {
  const navigate=useNavigate(); const [search,setSearch]=useState(''); const [type,setType]=useState('All'); const [date,setDate]=useState(''); const [page,setPage]=useState(1)
  const filtered=incidents.filter(i=>(type==='All'||i.classification===type)&&(i.camera.toLowerCase().includes(search.toLowerCase())||i.id.toLowerCase().includes(search.toLowerCase())||i.location.toLowerCase().includes(search.toLowerCase()))&&(!date||i.date===date))
  return <><PageHeader title="Incident History" subtitle="Review and investigate detected incidents" action={<button className="btn secondary"><Download size={16}/> Export</button>}/>
  <Card title="Incidents" subtitle={`${filtered.length} records found`}><div className="table-toolbar"><div className="table-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search incident or camera"/></div><div className="filters"><select value={type} onChange={e=>setType(e.target.value)}><option>All</option><option>Normal</option><option>Violence</option><option>Weaponized</option></select><input type="date" value={date} onChange={e=>setDate(e.target.value)}/><button className="icon-btn"><SlidersHorizontal size={16}/></button></div></div>
  {filtered.length?<div className="table-wrap"><table><thead><tr><th>Incident ID</th><th>Date & Time</th><th>Classification</th><th>Camera</th><th>Location</th><th>Status</th></tr></thead><tbody>{filtered.map(i=><tr key={i.id} onClick={()=>navigate(`/incidents/${i.id}`)}><td><strong>{i.id}</strong></td><td>{i.date}<span>{i.time}</span></td><td><StatusBadge {...i}/></td><td>{i.camera}<span>{i.cameraId}</span></td><td>{i.location}<span>{i.site}</span></td><td><span className={`table-status ${i.status.toLowerCase()}`}>{i.status}</span></td></tr>)}</tbody></table></div>:<EmptyState/>}
  <div className="pagination"><span>Showing {filtered.length} of {incidents.length} incidents</span><div><button disabled={page===1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={16}/></button><button className="page-active">{page}</button><button onClick={()=>setPage(p=>p+1)}><ChevronRight size={16}/></button></div></div></Card></>
}
