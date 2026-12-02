'use client'

import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { serviceIcons } from '@/lib/icons'
import { sections, services } from '@/lib/content'

export function ServicesSection() {
  const { t } = useI18n()

  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading {...sections.services} />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.icon]
          return (
            <li key={service.title.en}>
              <Reveal delay={index * 80} className="h-full">
                <article className="group flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="text-lg font-semibold leading-snug">{t(service.title)}</h3>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
