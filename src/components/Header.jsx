import React,{useState} from 'react'
import s from '../Portfolio.module.css'
const sections=[['sobre','Sobre mim'],['projetos','Projetos'],['habilidades','Habilidades'],['contato','Contato']]
export default function Header(){const [open,setOpen]=useState(false);return <header className={s.header}><div className={s.navbar}><a className={s.brand} href="#sobre" onClick={()=>setOpen(false)}>DA<span>.</span></a><button className={s.menu} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(v=>!v)}>{open?'Fechar':'Menu'}</button><nav id="navigation" aria-label="Navegação principal" className={open?s.navOpen:s.nav}>{sections.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}</nav></div></header>}
