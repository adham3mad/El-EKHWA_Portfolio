'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Bilingual, Lang } from '@/lib/content'

const LANG_STORAGE_KEY = 'ekhwa-lang'

type I18nContextValue = {
  lang: Lang
  toggleLang: () => void
  t: (text: Bilingual) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ar')

  useEffect(() => {
    const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (storedLang === 'ar' || storedLang === 'en') {
      setLang(storedLang)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const toggleLang = useCallback(() => {
    const nextLang: Lang = lang === 'ar' ? 'en' : 'ar'
    setLang(nextLang)
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang)
  }, [lang])

  const value = useMemo<I18nContextValue>(
    () => ({ lang, toggleLang, t: (text) => text[lang] }),
    [lang, toggleLang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}
