'use client'

import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import type { Bilingual } from '@/lib/content'

type SectionHeadingProps = {
  eyebrow: Bilingual
  title: Bilingual
  description?: Bilingual
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const { t } = useI18n()

  return (
    <Reveal className="max-w-2xl">
      <p className="text-sm font-semibold text-primary">{t(eyebrow)}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t(title)}</h2>
      {description && <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{t(description)}</p>}
    </Reveal>
  )
}
