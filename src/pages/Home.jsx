import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Projects from '../components/sections/Projects'
import Experience from '../components/sections/Experience'
import Services from '../components/sections/Services'
import Contact from '../components/sections/Contact'
import { useLanguage } from '../context/LanguageContext'
import useSeo from '../seo/useSeo'
import { homeMeta, homeJsonLd } from '../seo/meta'
import seo from '../seo/seo.json'
import es from '../locales/es.json'
import projects from '../data/projects.json'

const jsonLd = homeJsonLd(seo, es.services.items, [...projects].sort((a, b) => a.order - b.order))

export default function Home() {
  const { language } = useLanguage()
  const { hash } = useLocation()
  useSeo(homeMeta(seo, language), jsonLd)

  useEffect(() => {
    if (!hash || hash === '#') return
    let target = null
    try {
      target = document.querySelector(hash)
    } catch {
      return
    }
    target?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </>
  )
}
