'use client'

import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sections, units } from '@/lib/content'

export function UnitsSection() {
  const { t } = useI18n()

  return (
    <section id="units" className="border-y border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading {...sections.units} />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((unit, index) => (
            <li key={unit.code}>
              <Reveal delay={index * 80} className="h-full">
                <article className="flex h-full items-center gap-5 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                  <span
                    dir="ltr"
                    className="grid min-w-20 place-items-center rounded-xl bg-primary px-3 py-3 text-base font-bold whitespace-nowrap text-primary-foreground"
                  >
                    {unit.code}
                  </span>
                  <h3 className="font-semibold leading-snug">{t(unit.name)}</h3>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
