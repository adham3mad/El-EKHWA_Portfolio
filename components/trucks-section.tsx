'use client'

import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sections, truckGenerations, ui } from '@/lib/content'

export function TrucksSection() {
  const { t } = useI18n()

  return (
    <section id="trucks" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading {...sections.trucks} />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {truckGenerations.map((generation, index) => (
          <li key={generation}>
            <Reveal delay={index * 90} className="h-full">
              <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-xs text-muted-foreground">{t(ui.generation)}</p>
                <p className="mt-2 text-3xl font-bold text-primary" dir="ltr">
                  {generation}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 origin-center scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
