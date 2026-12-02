'use client'

import { Wrench } from 'lucide-react'
import Image from 'next/image'
import { useI18n } from '@/components/i18n-provider'
import { MediaFrame } from '@/components/media-frame'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { equipmentIcons } from '@/lib/icons'
import { photos, sections, workshop } from '@/lib/content'

export function WorkshopSection() {
  const { t } = useI18n()

  return (
    <section id="workshop" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading {...sections.workshop} />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
              {photos.workshop.src ? (
                <Image
                  src={photos.workshop.src}
                  alt={t(photos.workshop.alt)}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-primary/20 via-card to-muted">
                  <Wrench aria-hidden="true" className="size-16 text-primary/70" />
                </div>
              )}
            </div>
          </Reveal>

          <ul className="grid gap-3">
            {workshop.equipment.map((item, index) => {
              const Icon = equipmentIcons[item.icon]
              return (
                <li key={item.title.en}>
                  <Reveal delay={index * 100}>
                    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-primary/50">
                      <MediaFrame
                        src={item.image}
                        alt={item.title}
                        sizes="(min-width: 640px) 96px, 80px"
                        className="size-20 shrink-0 sm:size-24"
                      />
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <span className="font-medium leading-snug">{t(item.title)}</span>
                      </span>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
