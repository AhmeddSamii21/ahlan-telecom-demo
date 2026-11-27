import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { ar } from './ar.js'
import { en } from './en.js'
import { setFormatLang } from '../utils/format.js'

const dictionaries = { ar, en }
const LanguageContext = createContext(null)

// Data text is stored as { ar, en }. Plain strings (brand names, dynamic tx titles)
// pass through so existing state keeps working.
export function pick(field, lang) {
  if (field && typeof field === 'object' && !Array.isArray(field)) {
    return field[lang] ?? field.en ?? field.ar ?? ''
  }
  return field
}

// The app ships in English today, so English is the first-visit default.
const readLang = () => {
  try {
    const saved = localStorage.getItem('ahlan-lang')
    return saved === 'ar' || saved === 'en' ? saved : 'en'
  } catch {
    return 'en'
  }
}

// Pure template renderer. Also used to build bilingual text stored in app state,
// so notifications and history stay in the active language after a language switch.
export function translate(key, vars, language = 'en', fallback) {
  const template = String(dictionaries[language]?.[key] ?? fallback ?? key)
  const parts = template.split(/(\{\w+\})/g)
  if (parts.length === 1) return template

  const resolve = (part) => {
    const name = /^\{(\w+)\}$/.exec(part)?.[1]
    if (!name || !vars || !Object.prototype.hasOwnProperty.call(vars, name)) return part
    return vars[name]
  }
  const hasNode = Object.values(vars || {}).some(
    (value) => value !== null && typeof value === 'object'
  )
  if (!hasNode) return parts.map(resolve).map((part) => String(part)).join('')
  return parts.map((part, index) => {
    const value = resolve(part)
    return typeof value === 'object' && value !== null
      ? <span key={index}>{value}</span>
      : value
  }).filter((part) => part !== '')
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  // Keep formatters in sync during render so the first paint uses the right language.
  setFormatLang(lang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    try {
      localStorage.setItem('ahlan-lang', lang)
    } catch {
      // Storage unavailable: keep the in-memory language.
    }
  }, [lang, dir])

  const t = useCallback((key, vars, fallback) => translate(key, vars, lang, fallback), [lang])

  const pickForLang = useCallback((field) => pick(field, lang), [lang])

  const toggleLang = useCallback(() => {
    setLang((current) => (current === 'ar' ? 'en' : 'ar'))
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, pick: pickForLang, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
