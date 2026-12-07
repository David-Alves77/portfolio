import React, {useEffect,useRef,useState} from 'react'
import {groups} from '../data/content.js'
import s from '../Portfolio.module.css'

function TechnologyIcon({item}){
 const [failed,setFailed]=useState(false)
 const [name,folder,file]=item
 const src=folder?'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/'+folder+'/'+file+'.svg':null
 return src&&!failed?<img className={s.toolLogo} src={src} alt="" width="46" height="46" loading="lazy" decoding="async" onError={()=>setFailed(true)}/>:<svg className={s.toolLogo} viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="11" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="24" y="28" fontSize="12" fontWeight="700" fontFamily="system-ui" textAnchor="middle" fill="currentColor">{folder?name.replace(/[^A-Z0-9]/g,'').slice(0,3)||name.slice(0,2).toUpperCase():file}</text></svg>
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))

export default function ToolsShowcase({lang,t}){
 const section=useRef(null),sticky=useRef(null),viewport=useRef(null),track=useRef(null)
 const metrics=useRef({distance:0,travel:0,top:100,pinned:false})
 const dragging=useRef(null)
 const [layout,setLayout]=useState({height:0,pinned:false})
 const [progress,setProgress]=useState(0)
 const [active,setActive]=useState(0)
 useEffect(()=>{
   const media=window.matchMedia('(min-width: 320px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)')
   let frame=0
   const update=()=>{
     frame=0
     const m=metrics.current,v=viewport.current
     if(!v||!section.current)return
     if(m.pinned){
       const offset=clamp(m.top-section.current.getBoundingClientRect().top,0,m.travel)
       v.scrollLeft=m.travel?offset/m.travel*m.distance:0
     }
     const ratio=m.distance?clamp(v.scrollLeft/m.distance,0,1):0
     setProgress(ratio)
     setActive(Math.round(ratio*(groups.length-1)))
   }
   const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
   const measure=()=>{
     if(!viewport.current||!sticky.current||!section.current)return
     const v=viewport.current
     const distance=Math.max(0,v.scrollWidth-v.clientWidth)
     const top=parseFloat(getComputedStyle(sticky.current).top)||100
     const height=sticky.current.offsetHeight
     const pinned=media.matches&&distance>0&&height+top+12<window.innerHeight
     const travel=pinned?distance*.55:0
     metrics.current={distance,travel,top,pinned}
     setLayout(old=>old.pinned===pinned&&old.height===height+travel+2?old:{pinned,height:height+travel+2})
     schedule()
   }
   const ro=new ResizeObserver(measure)
   ro.observe(sticky.current);ro.observe(viewport.current);ro.observe(track.current)
   const v=viewport.current
   window.addEventListener('scroll',schedule,{passive:true})
   window.addEventListener('resize',measure)
   v.addEventListener('scroll',schedule,{passive:true})
   media.addEventListener('change',measure)
   measure()
   return ()=>{ro.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',measure);v.removeEventListener('scroll',schedule);media.removeEventListener('change',measure);cancelAnimationFrame(frame)}
 },[lang])
 const moveTo=(index,instant=false)=>{
   const m=metrics.current,v=viewport.current
   if(!v)return
   const ratio=clamp(index,0,groups.length-1)/(groups.length-1)
   const behavior=instant||window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
   if(m.pinned){
     const start=window.scrollY+section.current.getBoundingClientRect().top-m.top
     window.scrollTo({top:start+ratio*m.travel,behavior})
   }else v.scrollTo({left:ratio*m.distance,behavior})
 }
 const pointerDown=e=>{
   if(e.button!==0||(e.pointerType!=='mouse'&&!metrics.current.pinned))return
   dragging.current={x:e.clientX,y:e.clientY,start:viewport.current.scrollLeft,id:e.pointerId,engaged:e.pointerType==='mouse'}
   if(dragging.current.engaged)e.currentTarget.setPointerCapture(e.pointerId)
 }
 const pointerMove=e=>{
   const d=dragging.current,m=metrics.current
   if(!d||!m.distance||d.id!==e.pointerId)return
   if(!d.engaged){if(Math.abs(e.clientX-d.x)<10||Math.abs(e.clientX-d.x)<Math.abs(e.clientY-d.y))return;d.engaged=true;e.currentTarget.setPointerCapture(e.pointerId)}
   const ratio=clamp((d.start+d.x-e.clientX)/m.distance,0,1)
   moveTo(ratio*(groups.length-1),true)
 }
 const pointerEnd=()=>{dragging.current=null}
 return <section id="habilidades" ref={section} className={s.toolsSection} style={layout.pinned?{height:layout.height}:undefined}>
  <div ref={sticky} className={s.toolsSticky} data-pinned={layout.pinned}>
   <p className={s.eyebrow}>03 / {t.knowledge}</p>
   <div className={s.toolsHeading}><div><h2>{t.tools}</h2><p className={s.stackIntro}>{t.toolsIntro}</p></div><span className={s.toolsCounter}>{String(active+1).padStart(2,'0')} / {String(groups.length).padStart(2,'0')}</span></div>
   <div ref={viewport} className={s.toolsViewport} data-pinned={layout.pinned} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}>
    <div ref={track} className={s.toolsTrack}>
     {groups.map((group,index)=><article className={s.toolPanel} key={group.pt}><div className={s.panelHeading}><span>{String(index+1).padStart(2,'0')}</span><h3>{group[lang]}</h3></div><ul className={s.toolGrid}>{group.items.map(item=><li key={item[0]}><TechnologyIcon item={item}/><span>{item[0]}</span>{item[3]&&<small>{t.basics}</small>}</li>)}</ul></article>)}
    </div>
   </div>
   <div className={s.toolsControls}><p>{layout.pinned?t.scroll:t.swipe}</p><div className={s.toolsButtons}><button type="button" aria-label={t.previous} disabled={active===0} onClick={()=>moveTo(active-1)}>←</button><button type="button" aria-label={t.next} disabled={active===groups.length-1} onClick={()=>moveTo(active+1)}>→</button></div></div>
   <div className={s.toolsProgress} aria-hidden="true"><div style={{transform:'scaleX('+progress+')'}}/></div>
   <div className={s.toolsDots} role="group" aria-label={t.categories}>{groups.map((group,index)=><button key={group.pt} type="button" aria-label={group[lang]} aria-pressed={active===index} onClick={()=>moveTo(index)}/>)}</div>
  </div>
 </section>
}
