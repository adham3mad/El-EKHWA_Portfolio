'use client'

import { useI18n } from '@/components/i18n-provider'
import { brand, ui } from '@/lib/content'

export function SiteFooter() {
  const { t } = useI18n()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center text-sm text-muted-foreground sm:px-6 md:flex-row">
        <p>
          <span className="font-semibold text-foreground" lang="en">
            {brand.name}
          </span>
          {' · '}
          {t(brand.center)}
          {' · '}
          {t(brand.location)}
        </p>
        <p>
          © {new Date().getFullYear()} {t(ui.rights)}
        </p>
      </div>
    </footer>
  )
}
