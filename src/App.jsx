import React from 'react'
import Header from './components/Header.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import s from './Portfolio.module.css'
export default function App(){return <><a className={s.skip} href="#sobre">Pular navegação</a><Header/><main className={s.main}><About/><Projects/><Skills/><Contact/></main><footer className={s.footer}>© {new Date().getFullYear()} David Alves · Desenvolvido com React</footer></>}
