import { useRef, useState } from 'react'
import { Upload, FileVideo, Play, CheckCircle2, ScanSearch, Image } from 'lucide-react'
import { PageHeader, Card, StatusBadge } from '../components/Shared'

export default function VideoAnalysis() {
  const inputRef = useRef()
  const [file, setFile] = useState(null)
  const [phase, setPhase] = useState('idle')
  const [progress, setProgress] = useState(0)
  const start = () => {
    if (!file) { inputRef.current.click(); return }
    setPhase('running'); setProgress(12)
    let p=12; const timer=setInterval(()=>{p+=18; setProgress(Math.min(p,100)); if(p>=100){clearInterval(timer); setPhase('complete')}},400)
  }
  return <>
    <PageHeader title="Video Analysis" subtitle="Upload recorded footage for AI classification" action={<button className="btn primary" onClick={start} disabled={phase==='running'}><Play size={16}/> Start Analysis</button>}/>
    <div className="analysis-grid"><Card title="Upload Video" subtitle="Supported formats: MP4, AVI, MOV"><div className="upload-zone" onClick={()=>inputRef.current.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();setFile(e.dataTransfer.files[0])}}><input ref={inputRef} type="file" accept="video/*" hidden onChange={e=>setFile(e.target.files[0])}/><div className="upload-icon"><Upload size={24}/></div><strong>{file ? file.name : 'Drop a video here or browse'}</strong><span>{file ? `${(file.size/1024/1024).toFixed(1)} MB · Ready for analysis` : 'Maximum file size: 500 MB'}</span>{file && <button className="text-btn" onClick={(e)=>{e.stopPropagation();setFile(null)}}>Remove</button>}</div></Card>
    <Card title="Selected Video" subtitle="Input information"><div className="video-info">{file ? <><div className="file-icon"><FileVideo size={24}/></div><div><strong>{file.name}</strong><span>{(file.size/1024/1024).toFixed(1)} MB</span></div></> : <><div className="file-icon muted"><FileVideo size={24}/></div><div><strong>No video selected</strong><span>Choose a file to begin</span></div></>}</div></Card>
    <Card title="Analysis Status" subtitle="Processing workflow"><div className="status-panel"><div className="status-row"><span className={phase!=='idle'?'done':''}><CheckCircle2 size={16}/></span><div><strong>Video received</strong><small>{phase==='idle'?'Waiting for upload':'Ready'}</small></div></div><div className="status-row"><span className={phase==='running'?'processing':phase==='complete'?'done':''}><ScanSearch size={16}/></span><div><strong>AI classification</strong><small>{phase==='running'?`Processing ${progress}%`:phase==='complete'?'Complete':'Not started'}</small></div></div>{phase==='running'&&<div className="progress"><i style={{width:`${progress}%`}}/></div>}</div></Card>
    <Card title="AI Prediction" subtitle="Classified from the uploaded sample" className="prediction-card"><div className={`prediction-result ${phase==='complete'?'show':''}`}>{phase==='complete'?<><StatusBadge classification="Violence" alert="yellow"/><strong>Violence detected</strong><p>The sample result indicates aggressive activity in the analysed segment.</p><small>Demonstration result · Replace with the Flask API response</small></>:<div className="waiting"><ScanSearch size={28}/><span>Awaiting analysis</span></div>}</div></Card></div>
    <div className="explain-grid"><Card title="Explainability Visualization" subtitle="Frames and regions used for the result"><div className="explain-visual">{phase==='complete'?<><div className="heat-frame"><div className="heat-box"/><span>Frame 184</span></div><div className="legend"><b>Detection emphasis</b><div><i className="yellow"/><span>Violence pattern</span></div></div></>:<div className="waiting"><Image size={30}/><span>Visualization appears after analysis</span></div>}</div></Card></div>
  </>
}
