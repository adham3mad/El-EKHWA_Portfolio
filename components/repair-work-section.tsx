'use client'

import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { repairIcons } from '@/lib/icons'
import { repairWork, sections } from '@/lib/content'

export function RepairWorkSection() {
  const { t } = useI18n()

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading {...sections.work} />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {repairWork.map((item, index) => {
          const Icon = repairIcons[item.icon]
          return (
            <li key={item.title.en}>
              <Reveal delay={(index % 5) * 80} className="h-full">
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                  <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="text-sm font-semibold leading-relaxed">{t(item.title)}</h3>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
