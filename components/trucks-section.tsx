'use client'

import { useI18n } from '@/components/i18n-provider'
import { MediaFrame } from '@/components/media-frame'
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
          <li key={generation.code}>
            <Reveal delay={index * 90} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <MediaFrame
                  src={generation.image}
                  alt={generation.alt}
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-4/3 w-full"
                />
                <div className="flex flex-1 flex-col items-center justify-center p-4">
                  <p className="text-xs text-muted-foreground">{t(ui.generation)}</p>
                  <p className="mt-1.5 text-2xl font-bold text-primary" dir="ltr">
                    {generation.code}
                  </p>
                </div>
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
