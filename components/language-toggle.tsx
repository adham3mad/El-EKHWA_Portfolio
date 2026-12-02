'use client'

import { Languages } from 'lucide-react'
import { useI18n } from '@/components/i18n-provider'
import { Button } from '@/components/ui/button'
import { ui } from '@/lib/content'

export function LanguageToggle() {
  const { lang, t, toggleLang } = useI18n()
  const otherLang = lang === 'ar' ? 'en' : 'ar'

  return (
    <Button type="button" variant="outline" onClick={toggleLang} className="h-9 gap-2 px-3">
      <Languages aria-hidden="true" />
      <span lang={otherLang}>{t(ui.switchLanguage)}</span>
    </Button>
  )
}
