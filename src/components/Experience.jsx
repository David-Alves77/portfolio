import React,{useEffect,useRef,useState} from 'react'
import s from '../Portfolio.module.css'

const jobs=[
 {company:'Full House',period:['Jul/2026 — Atual','Jul 2026 — Present'],title:['Montador / Auxiliar de produção','Assembler / Production assistant'],tags:[['Rotinas operacionais','Trabalho em equipe','Qualidade'],['Operations','Teamwork','Quality']],desc:['Atuação na montagem e nas rotinas de produção, com atenção à qualidade, organização e colaboração com a equipe.','Assembly and production routines, with attention to quality, organization and teamwork.']},
 {company:'Vanderlande Industries do Brasil',period:['Jun/2024 — Jan/2026','Jun 2024 — Jan 2026'],title:['Operador de Sistema de Transporte de Bagagem II','Baggage Handling System Operator II'],tags:[['Operação de sistemas','Segurança','Melhoria de processos'],['Systems operation','Safety','Process improvement']],desc:['Operação e acompanhamento do sistema de transporte de bagagens no ambiente aeroportuário. Identificação de gargalos e ocorrências, comunicação com as equipes e sugestões de melhorias para a segurança e a continuidade da operação.','Operated and monitored the airport baggage handling system. Identified bottlenecks and incidents, communicated with teams and suggested improvements to safety and operational continuity.']},
 {company:'Swissport / ISBET',period:['Fev/2023 — Mai/2024','Feb 2023 — May 2024'],title:['Experiência em operações aeroportuárias','Airport operations experience'],tags:[['Ambiente aeroportuário','Responsabilidade'],['Airport environment','Responsibility']],desc:['Experiência profissional como terceirizado na Swissport por meio do ISBET, no ambiente aeroportuário.','Professional experience at Swissport through ISBET in the airport environment.']}
]
export default function Experience({pt}){
 const [active,setActive]=useState(0)
 const list=useRef(null)
 const l=pt?0:1
 useEffect(()=>{
  let frame=0
  const update=()=>{frame=0;const cards=Array.from(list.current?.children||[]);if(!cards.length)return;const line=window.innerHeight*.42;let chosen=0;for(let i=0;i<cards.length;i++){if(cards[i].getBoundingClientRect().top<=line)chosen=i}setActive(chosen)}
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule()
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
 },[])
 return <div className={s.experienceLayout}><aside className={s.experienceCounter} aria-hidden="true"><div><strong>0{active+1}</strong><span>/ 0{jobs.length}</span></div><p><i/>{jobs[active].company}</p><div className={s.experienceSegments}>{jobs.map((job,i)=><span key={job.company} data-active={i===active}/>)}</div></aside><div ref={list} className={s.experienceList}>{jobs.map((job,i)=><article key={job.company} data-active={active===i}><p className={s.eyebrow}>0{i+1} · {job.company} · {job.period[l]}</p><h3>{job.title[l]}</h3><ul className={s.tags}>{job.tags[l].map(tag=><li key={tag}>{tag}</li>)}</ul><p>{job.desc[l]}</p></article>)}</div></div>
}
