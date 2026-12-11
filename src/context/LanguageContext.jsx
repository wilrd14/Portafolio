import { createContext, useContext, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const LanguageContext = createContext()

import es from '../locales/es.json'
import en from '../locales/en.json'

const translations = { es, en }

// Legal pages stay in English for TikTok review, regardless of the UI language.
const ENGLISH_PATHS = new Set(['/terms', '/privacy'])

export function LanguageProvider({ children }) {
  const { pathname } = useLocation()
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language')
      if (saved) return saved
      return 'es'
    }
    return 'es'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const english = ENGLISH_PATHS.has(path) || language === 'en'
    document.documentElement.lang = english ? 'en' : 'es-DO'
  }, [language, pathname])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es')
  }

  const t = (key) => {
    const keys = key.split('.')
    let value = translations[language]
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
