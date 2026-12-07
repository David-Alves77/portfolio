import React,{useEffect,useRef,useState} from 'react'
import {projects} from './data/projects.js'
import {copy,englishProjects,groups} from './data/content.js'
import ToolsShowcase,{TechnologyIcon} from './components/ToolsShowcase.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import s from './Portfolio.module.css'

const ids=['sobre','habilidades','experiencia','projetos','certificacoes','contato']
const profile='https://www.linkedin.com/in/david-alves-bordin-92a6b/'
const github='https://github.com/David-Alves77'
const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}}
const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}}
const allTools=groups.flatMap(g=>g.items)
const orbitNames=['Python','FastAPI','PostgreSQL','Docker','Git','React','Redis','TypeScript']
const orbit=orbitNames.map(name=>allTools.find(item=>item[0]===name)).filter(Boolean)

function WindowBar({title}){return <div className={s.windowBar}><span className={s.windowLights}><i/><i/><i/></span><span>{title}</span><span className={s.windowSpacer}/></div>}
function HeroOrbit({lang}){
 return <div className={s.orbitScene}>
  <div className={s.orbitRing} aria-hidden="true"/>
  <div className={s.orbit} aria-hidden="true">{orbit.map((item,i)=><div className={s.orbitPosition} key={item[0]} style={{'--angle':i*360/orbit.length+'deg'}}><div className={s.orbitTile}><TechnologyIcon item={item}/></div></div>)}</div>
  <div className={s.heroWindow}>
   <WindowBar title="portfolio.py"/>
   <pre className={s.code}><code><span className={s.keyword}>portfolio</span> = {'{'}{'\n'}    <span className={s.string}>"{lang==='pt'?'foco':'focus'}"</span>: "Back-end",{'\n'}    <span className={s.string}>"stack"</span>: ["Python", "FastAPI"],{'\n'}    <span className={s.string}>"database"</span>: "PostgreSQL",{'\n'}    <span className={s.string}>"{lang==='pt'?'local':'location'}"</span>: "Guarulhos, SP",{'\n'}{'}'}<span className={s.cursor}/></code></pre>
   <div className={s.windowFoot}><span><i/> main</span><span>Python · UTF-8</span></div>
  </div>
  <div className={s.location}><span>⌖</span><div><strong>Guarulhos, SP</strong><small>Full Stack Python · EBAC</small></div></div>
 </div>
}
function SectionHead({number,first,accent,intro}){return <><p className={s.eyebrow}>0{number} / 06</p><div className={s.editorialHead}><h2>{first}<em>{accent}</em></h2>{intro&&<p>{intro}</p>}</div></>}
export default function App(){
 const [light,setLight]=useState(()=>read('portfolio-theme','dark')==='light')
 const [lang,setLang]=useState(()=>read('portfolio-language','pt')==='en'?'en':'pt')
 const [loading,setLoading]=useState(true)
 const [filter,setFilter]=useState(0)
 const [active,setActive]=useState('')
 const progress=useRef(null)
 const finish=React.useCallback(()=>setLoading(false),[])
 const t=copy[lang],pt=lang==='pt'
 const nav=pt?['Sobre','Tecnologias','Experiência','Projetos','Certificações','Contato']:['About','Technologies','Experience','Projects','Certificates','Contact']
 useEffect(()=>{document.documentElement.dataset.theme=light?'light':'dark';save('portfolio-theme',light?'light':'dark');document.querySelector('meta[name="theme-color"]')?.setAttribute('content',light?'#f5f3f7':'#100e16')},[light])
 useEffect(()=>{document.documentElement.lang=pt?'pt-BR':'en';document.title=t.title;document.querySelector('meta[name="description"]')?.setAttribute('content',t.description);save('portfolio-language',lang)},[lang,pt,t])
 useEffect(()=>{
   let raf=0
   const update=()=>{raf=0;const max=document.documentElement.scrollHeight-window.innerHeight;if(progress.current)progress.current.style.transform='scaleX('+Math.max(0,Math.min(1,max?window.scrollY/max:0))+')';let selected='';for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<window.innerHeight*.35)selected=id}setActive(selected)}
   const schedule=()=>{if(!raf)raf=requestAnimationFrame(update)}
   window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule()
   return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
 },[loading,lang,filter])
 const visible=projects.filter(p=>filter===0||p.kind.startsWith(filter===1?'BACK-END':'FRONT-END'))
 return <>{loading&&<LoadingScreen t={t} onDone={finish}/>}<div className={loading?s.pageHidden:s.pageReady}>
  <div className={s.liquidBackground} aria-hidden="true"/>
  <a className={s.skip} href="#sobre">{t.skip}</a>
  <header className={s.header}><nav aria-label={t.navLabel}>{ids.map((id,i)=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{nav[i]}</a>)}</nav><div className={s.headerControls}><div className={s.language} role="group" aria-label={t.language}>{['pt','en'].map(code=><button key={code} type="button" aria-pressed={lang===code} onClick={()=>setLang(code)}>{code.toUpperCase()}</button>)}</div><button type="button" className={s.theme} role="switch" aria-checked={light} aria-label={t.theme} title={light?t.themeOff:t.themeOn} onClick={()=>setLight(v=>!v)}>{light?'☾':'☀'}</button></div><div className={s.navProgress} aria-hidden="true"><div ref={progress}/></div></header>
  <main className={s.main}>
   <section id="inicio" className={s.hero}><div className={s.heroCopy}><p className={s.availability}><i/>{t.available}</p><h1>{pt?'Oi, eu sou o':'Hi, I’m'}<br/><em>David Alves.</em></h1><h2>{pt?'Desenvolvedor Back-end Python em formação':'Aspiring Python Back-end Developer'}</h2><p className={s.bio}>{t.bio}</p><div className={s.actions}><a className={s.primary} href="#projetos">{pt?'Ver projetos':'View projects'} ↗</a><a className={s.secondary} href={github} target="_blank" rel="noreferrer">GitHub ↗</a><a className={s.secondary} href={profile} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div><HeroOrbit lang={lang}/><a className={s.exploreHint} href="#sobre">{pt?'Role para explorar':'Scroll to explore'} ↓</a></section>
   <section id="sobre" className={s.section}><SectionHead number={1} first={pt?'Sobre ':'About '} accent={pt?'mim':'me'} intro={pt?'Minha trajetória reúne formação em tecnologia, experiência profissional e curiosidade pela lógica por trás das aplicações.':'My background combines technology studies, professional experience and curiosity about the logic behind applications.'}/><div className={s.aboutGrid}><div className={s.aboutCopy}><h3>{pt?'Gosto de entender o que acontece por trás de uma aplicação: da primeira requisição até os dados no banco.':'I like understanding what happens behind an application, from the first request to the data in the database.'}</h3><p>{t.about1}</p><p>{t.about2}</p></div><div className={s.aboutWindow}><WindowBar title="david@portfolio: ~"/><div className={s.aboutCommands}><p><b>$ whoami</b><br/>David Alves · Back-end Python</p><p><b>$ cat {pt?'formacao':'education'}.txt</b><br/>EBAC · Full Stack Python</p><p><b>$ cat stack.json</b><br/>{'{'} "Python", "FastAPI", "SQL", "Docker" {'}'}</p><p><b>$ pwd</b><br/>Guarulhos, São Paulo, Brasil</p><p><b>$</b> <span className={s.cursor}/></p></div></div></div></section>
   <ToolsShowcase lang={lang} t={t}/>
   <section id="experiencia" className={s.section}><SectionHead number={3} first={pt?'Experiência':'Experience'} accent="." intro={pt?'Experiências profissionais que contribuíram para minha responsabilidade, comunicação e atenção aos detalhes.':'Professional experience that shaped my responsibility, communication and attention to detail.'}/><div className={s.timeline}><article><span>Full House</span><h3>{pt?'Auxiliar de produção':'Production assistant'}</h3><p>{pt?'Atuação em rotinas operacionais, colaboração com a equipe e identificação de melhorias no dia a dia.':'Operational routines, teamwork and identifying everyday process improvements.'}</p></article><article><span>Swissport / ISBET</span><h3>{pt?'Experiência anterior':'Previous work experience'}</h3><p>2023 — 2024</p></article></div></section>
   <section id="projetos" className={s.section}><SectionHead number={4} first={pt?'Projetos em ':'Featured '} accent={pt?'destaque':'projects'} intro={pt?'Seis projetos acadêmicos que mostram minha evolução em APIs, bancos de dados, testes, infraestrutura e desenvolvimento web.':'Six academic projects showing my growth in APIs, databases, testing, infrastructure and web development.'}/><div className={s.filters} role="group" aria-label={t.filter}>{t.filters.map((label,i)=><button type="button" key={i} aria-pressed={filter===i} onClick={()=>setFilter(i)}>{label}</button>)}</div><div className={s.featureList}>{visible.map((p,i)=>{const [title,kind,description]=pt?[p.title,p.kind,p.description]:englishProjects[p.image]||[p.title,p.kind,p.description];return <article key={p.image} className={s.feature}><div className={s.projectWindow}><WindowBar title={p.repo?p.repo.split('/').pop():pt?'Prática acadêmica':'Coursework'}/><img src={import.meta.env.BASE_URL+'images/'+p.image+'.svg'} alt={pt?'Ilustração do projeto':'Project illustration'} loading="lazy" width="640" height="360"/><span className={s.illustration}>{pt?'Ilustração conceitual':'Concept illustration'}</span></div><div className={s.featureCopy}><p className={s.eyebrow}>0{i+1} · {kind}</p><h3>{title}</h3><p>{description}</p><ul className={s.tags}>{p.tech.map(name=><li key={name}>{name}</li>)}</ul><div className={s.actions}>{p.repo?<a className={s.primary} href={p.repo} target="_blank" rel="noreferrer">{t.repo} ↗</a>:<span className={s.eyebrow}>{t.local}</span>}{p.demo&&<a className={s.secondary} href={p.demo} target="_blank" rel="noreferrer">{t.demo} ↗</a>}</div></div></article>})}</div></section>
   <section id="certificacoes" className={s.section}><SectionHead number={5} first={pt?'Formação e certificações':'Education and certificates'} accent="." intro={pt?'Formação em desenvolvimento de software e aprimoramento contínuo dos conhecimentos.':'Software development studies and continuous learning.'}/><div className={s.certGrid}><div className={s.certSeal}><span>EBAC</span><small>Full Stack Python</small></div><div className={s.certDetails}><p className={s.eyebrow}>{t.education}</p><h3>{pt?'Desenvolvedor Full Stack Python':'Full Stack Python Developer'}</h3><p>{t.school}</p><a className={s.secondary} href={profile} target="_blank" rel="noreferrer">{pt?'Ver perfil e certificações no LinkedIn':'View LinkedIn profile and credentials'} ↗</a></div></div></section>
   <section id="contato" className={s.contactSection}><div><p className={s.eyebrow}>06 / 06</p><h2>{pt?'Vamos':'Let’s'}<br/><em>{pt?'conversar?':'talk?'}</em></h2><p className={s.availability}><i/>{t.available}</p><p className={s.bio}>{t.contactText} {pt?'Busco oportunidades de estágio ou nível júnior em desenvolvimento Back-end Python.':'I am looking for internship or junior opportunities in Python back-end development.'}</p><div className={s.actions}><a className={s.primary} href={profile} target="_blank" rel="noreferrer">LinkedIn ↗</a><a className={s.secondary} href={github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div><div className={s.contactWindow}><WindowBar title={pt?'Nova mensagem':'New message'}/><div className={s.messageField}><span>{pt?'Para':'To'}</span><strong>David Alves</strong></div><div className={s.messageField}><span>{pt?'Assunto':'Subject'}</span><strong>{pt?'Contato pelo portfólio':'Portfolio inquiry'}</strong></div><p>{pt?'Olá, David! Vi seu portfólio e gostaria de conversar com você.':'Hi, David! I saw your portfolio and would like to get in touch.'} <span className={s.cursor}/></p><div className={s.messageAction}><a className={s.primary} href={profile} target="_blank" rel="noreferrer">{pt?'Abrir LinkedIn':'Open LinkedIn'} ↗</a></div></div></section>
  </main><footer className={s.footer}>David Alves · Guarulhos, SP <span>React + Vite</span></footer>
 </div></>
}
