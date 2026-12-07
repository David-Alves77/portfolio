import React,{useEffect,useRef,useState} from 'react'
import {groups} from '../data/content.js'
import s from '../Portfolio.module.css'

// Logos use a pinned Devicon release or Simple Icons. Concepts and network
// failures use original vector pictograms, never letter abbreviations.
const extraLogos={
 Celery:['celery','78a941'],
 'Module Federation':['modulefederation','a9a0ff'],
 'React Testing Library':['testinglibrary','e45a61'],
 Lighthouse:['lighthouse','f78b56']
}
const pictograms={
 SQL:'database',PostgreSQL:'database',SQLite:'database',Redis:'database',
 Celery:'queue',Kafka:'queue',REST:'api',FastAPI:'api','Swagger / OpenAPI':'api',
 'CSS Modules':'modules','Module Federation':'federation',Webpack:'federation',
 'React Testing Library':'test',Pytest:'test',Jest:'test',ESLint:'test',Lighthouse:'lighthouse',
 Python:'code',JavaScript:'code',TypeScript:'code',HTML5:'code',CSS3:'code',React:'federation',
 'Next.js':'code','Tailwind CSS':'modules',Pydantic:'test',SQLAlchemy:'database',
 'VS Code':'code',Git:'branch',GitHub:'branch',Docker:'container','Docker Compose':'container',
 Poetry:'package','GitHub Actions':'workflow',Insomnia:'api',Vercel:'deploy',Kubernetes:'container'
}
function ToolPictogram({name}){
 const kind=pictograms[name]||'code'
 const artwork={
 database:<><ellipse cx="24" cy="11" rx="15" ry="6"/><path d="M9 11v25c0 8 30 8 30 0V11M9 23c0 8 30 8 30 0M9 30c0 8 30 8 30 0"/></>,
 queue:<><rect x="5" y="7" width="11" height="11" rx="2"/><rect x="19" y="7" width="11" height="11" rx="2"/><rect x="33" y="7" width="11" height="11" rx="2"/><path d="M10 23v7h28v-7M24 30v11m-5-5 5 5 5-5"/></>,
 api:<><rect x="3" y="10" width="15" height="28" rx="3"/><rect x="30" y="10" width="15" height="28" rx="3"/><path d="M18 19h12m-4-4 4 4-4 4M30 29H18m4-4-4 4 4 4"/></>,
 modules:<><rect x="6" y="6" width="16" height="16" rx="3" fill="currentColor" fillOpacity=".2"/><rect x="26" y="6" width="16" height="16" rx="3"/><rect x="6" y="26" width="16" height="16" rx="3"/><rect x="26" y="26" width="16" height="16" rx="3" fill="currentColor" fillOpacity=".2"/></>,
 federation:<><rect x="17" y="17" width="14" height="14" rx="3" fill="currentColor" fillOpacity=".2"/><rect x="3" y="3" width="11" height="11" rx="2"/><rect x="34" y="3" width="11" height="11" rx="2"/><rect x="3" y="34" width="11" height="11" rx="2"/><rect x="34" y="34" width="11" height="11" rx="2"/><path d="m14 14 5 5m15-5-5 5m-15 15 5-5m15 5-5-5"/></>,
 test:<><rect x="10" y="8" width="28" height="34" rx="4"/><path d="M19 8V5h10v3M17 23l5 5 10-11M17 35h14"/></>,
 lighthouse:<><path d="M15 43h18M18 43l3-25h6l3 25M17 18h14V9H17zM16 9l8-6 8 6M12 11 4 7m8 9H4m32-5 8-4m-8 9h8M20 31h8"/><path d="M9 43h30"/></>,
 code:<><rect x="4" y="7" width="40" height="34" rx="5"/><path d="M4 15h40m-26 7-6 5 6 5m12-10 6 5-6 5m-4-13-4 16"/></>,
 branch:<><circle cx="12" cy="9" r="4"/><circle cx="12" cy="39" r="4"/><circle cx="36" cy="13" r="4"/><path d="M12 13v22m24-18v4c0 9-24 5-24 14"/></>,
 container:<><rect x="5" y="14" width="38" height="26" rx="3"/><path d="M5 23h38m-29 0v17m10-17v17m10-17v17M16 14V8h16v6"/></>,
 package:<><path d="m24 4 18 10v20L24 44 6 34V14zM6 14l18 10 18-10M24 24v20M15 9l18 10"/></>,
 workflow:<><rect x="3" y="17" width="14" height="14" rx="3"/><rect x="31" y="5" width="14" height="14" rx="3"/><rect x="31" y="29" width="14" height="14" rx="3"/><path d="M17 24h7m0 0V12h7m-7 12v12h7"/></>,
 deploy:<><path d="m24 5 19 33H5z" fill="currentColor" fillOpacity=".15"/><path d="M24 17v12m-5-5 5-5 5 5"/></>
 }
 return <svg className={s.toolLogo} viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{artwork[kind]}</svg>
}
export function TechnologyIcon({item}){
 const [failed,setFailed]=useState(false)
 const [name,folder,file]=item
 const extra=extraLogos[name]
 const src=extra?'https://cdn.simpleicons.org/'+extra.join('/'):folder?'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/'+folder+'/'+file+'.svg':null
 const mono=['Next.js','GitHub','Kafka','Vercel'].includes(name)
 return src&&!failed?<img className={s.toolLogo} data-monochrome={mono||undefined} src={src} alt="" width="46" height="46" loading="lazy" decoding="async" onError={()=>setFailed(true)}/>:<ToolPictogram name={name}/>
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
