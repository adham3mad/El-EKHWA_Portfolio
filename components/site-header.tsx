'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { LanguageToggle } from '@/components/language-toggle'
import { useI18n } from '@/components/i18n-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { brand, navItems, ui } from '@/lib/content'

export function SiteHeader() {
  const { t } = useI18n()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground"
          >
            AE
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-wide" lang="en">
              {brand.name}
            </span>
            <span className="text-xs text-muted-foreground">{t(brand.center)}</span>
          </span>
        </a>

        <nav aria-label={t(ui.mainNav)} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={t(isMenuOpen ? ui.closeMenu : ui.menu)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-nav" aria-label={t(ui.mainNav)} className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {t(item.label)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
