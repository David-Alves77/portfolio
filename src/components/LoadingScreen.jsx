import React,{useEffect,useState} from 'react'
import s from '../Portfolio.module.css'
export default function LoadingScreen({t,onDone}){
 const [percent,setPercent]=useState(0)
 useEffect(()=>{
   let frame,finishedAt=0
   let ready=document.readyState==='complete'
   const loaded=()=>{ready=true}
   window.addEventListener('load',loaded,{once:true})
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
   const start=performance.now()
   const oldOverflow=document.body.style.overflow
   document.body.style.overflow='hidden'
   const tick=now=>{
     const elapsed=now-start
     const min=reduced?0:650
     // Visual progress tied to page readiness, not a measured network percentage.
     const complete=(ready&&elapsed>=min)||elapsed>=2400
     setPercent(complete?100:Math.min(94,Math.floor(elapsed/Math.max(min,1)*94)))
     if(complete&&!finishedAt)finishedAt=now
     if(finishedAt&&now-finishedAt>=(reduced?0:160)){onDone();return}
     frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
   return()=>{cancelAnimationFrame(frame);window.removeEventListener('load',loaded);document.body.style.overflow=oldOverflow}
 },[onDone])
 return <div className={s.loader}><div className={s.loaderInner}><span>David Alves<span className={s.loaderDot}>.</span></span><strong aria-hidden="true">{percent}<small>%</small></strong><div className={s.loaderTrack} role="progressbar" aria-label={t.loading} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div style={{width:percent+'%'}}/></div><p>{t.loading}</p></div></div>
}
