import React,{useEffect,useRef,useState} from 'react'
import {groups} from '../data/content.js'
import s from '../Portfolio.module.css'

export function TechnologyIcon({item}){
 const [failed,setFailed]=useState(false)
 const [name,folder,file]=item
 const src=folder?'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/'+folder+'/'+file+'.svg':null
 return src&&!failed?<img className={s.toolLogo} src={src} alt="" width="46" height="46" loading="lazy" decoding="async" onError={()=>setFailed(true)}/>:<svg className={s.toolLogo} viewBox="0 0 48 48" aria-hidden="true"><text x="24" y="28" fontSize="15" fontWeight="700" fontFamily="monospace" textAnchor="middle" fill="currentColor">{folder?name.slice(0,2):file}</text></svg>
}
const descriptions=[
 ['Linguagens que utilizo para construir aplicações e trabalhar com dados.','Languages I use to build applications and work with data.'],
 ['APIs, validação de dados e processamento em segundo plano.','APIs, data validation and background processing.'],
 ['Interfaces responsivas e aplicações web baseadas em componentes.','Responsive interfaces and component-based web applications.'],
 ['Persistência, consultas e comunicação entre serviços.','Persistence, queries and communication between services.'],
 ['Testes automatizados, análise de código e desempenho.','Automated testing, code analysis and performance.'],
 ['Ambiente de desenvolvimento, versionamento e infraestrutura.','Development environment, version control and infrastructure.']
]
export default function ToolsShowcase({lang,t}){
 const section=useRef(null),sticky=useRef(null),viewport=useRef(null),track=useRef(null),bar=useRef(null)
 const [pinned,setPinned]=useState(false)
 useEffect(()=>{
   const media=window.matchMedia('(min-width: 850px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)')
   let frame=0, distance=0, travel=0, top=0, enabled=false
   const update=()=>{
     frame=0
     if(!enabled)return
     const fraction=Math.max(0,Math.min(1,(top-section.current.getBoundingClientRect().top)/Math.max(1,travel)))
     track.current.style.transform='translate3d('+(-distance*fraction)+'px,0,0)'
     bar.current.style.transform='scaleX('+fraction+')'
   }
   const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
   const measure=()=>{
     enabled=media.matches
     if(!enabled){section.current.style.height='';track.current.style.transform='';bar.current.style.transform='';setPinned(false);return}
     top=parseFloat(getComputedStyle(sticky.current).top)||88
     distance=Math.max(0,track.current.scrollWidth-viewport.current.clientWidth)
     travel=distance*.78
     setPinned(true)
     section.current.style.height=(Math.max(sticky.current.offsetHeight,window.innerHeight-top)+travel+2)+'px'
     schedule()
   }
   const ro=new ResizeObserver(measure);ro.observe(viewport.current);ro.observe(sticky.current);ro.observe(track.current)
   window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',measure);media.addEventListener('change',measure)
   measure()
   return()=>{cancelAnimationFrame(frame);ro.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',measure);media.removeEventListener('change',measure)}
 },[lang])
 return <section id="habilidades" ref={section} className={s.toolsSection}>
  <div ref={sticky} className={s.toolsSticky} data-pinned={pinned}>
   <p className={s.eyebrow}>02 / 06</p>
   <div className={s.toolsHeading}><h2>{lang==='pt'?'Tecnologias':'Technologies'}<em>.</em></h2><p className={s.stackIntro}>{t.toolsIntro} {lang==='pt'?'As categorias também incluem ferramentas que estou aprofundando.':'The categories also include tools I am currently exploring.'}</p></div>
   <div ref={viewport} className={s.toolsViewport} data-pinned={pinned}>
    <div ref={track} className={s.toolsTrack}>
     {groups.map((group,index)=><article className={s.toolPanel} key={group.pt}><div className={s.panelHeading}><span>0{index+1} — 0{groups.length}</span><h3>{group[lang]}</h3><p>{descriptions[index][lang==='pt'?0:1]}</p></div><ul className={s.toolGrid}>{group.items.map(item=><li key={item[0]}><div className={s.iconTile}><TechnologyIcon item={item}/></div><span>{item[0]}</span>{item[3]&&<small>{t.basics}</small>}</li>)}</ul></article>)}
    </div>
   </div>
   <div className={s.toolsControls}><p>{pinned?t.scroll:(lang==='pt'?'Continue descendo para ver todas as categorias.':'Keep scrolling to explore all categories.')}</p></div>
   <div className={s.toolsProgress} aria-hidden="true"><div ref={bar}/></div>
  </div>
 </section>
}
