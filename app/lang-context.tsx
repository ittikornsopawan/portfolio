'use client'

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Lang } from '@/lib/i18n'

interface LangCtx { lang: Lang; setLang: (l: Lang) => void }

const LangContext = createContext<LangCtx>({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  // storage access throws when the browser blocks site data; English is the fallback then
  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang')
      if (saved === 'en' || saved === 'th') setLangState(saved)
    } catch {}
  }, [])

  // keep <html lang> in sync so screen readers and line breaking use the right language
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('portfolio-lang', l)
    } catch {}
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
