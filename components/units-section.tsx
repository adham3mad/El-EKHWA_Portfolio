'use client'

import { useI18n } from '@/components/i18n-provider'
import { MediaFrame } from '@/components/media-frame'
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
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                  <MediaFrame
                    src={unit.image}
                    alt={unit.name}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-4/3 w-full"
                  />
                  <div className="flex items-center gap-4 px-2 pb-2">
                    <span
                      dir="ltr"
                      className="grid min-w-20 place-items-center rounded-xl bg-primary px-3 py-2 text-base font-bold whitespace-nowrap text-primary-foreground"
                    >
                      {unit.code}
                    </span>
                    <h3 className="font-semibold leading-snug">{t(unit.name)}</h3>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
