'use client'

import { MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import { buttonVariants } from '@/components/ui/button'
import { contacts, hero, photos, ui } from '@/lib/content'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const { t } = useI18n()
  const primaryContact = contacts[0]

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-grid animate-grid-drift absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute start-1/2 top-0 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              {t(hero.eyebrow)}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold leading-[1.2] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t(hero.title)}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t(hero.subtitle)}
            </p>
          </Reveal>

          <Reveal delay={250}>
            <p className="mt-3 max-w-xl text-pretty text-sm font-medium text-primary">{t(hero.specialty)}</p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${primaryContact.international}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: 'lg' }), 'h-12 px-5 text-base transition-transform hover:-translate-y-0.5')}
              >
                <MessageCircle aria-hidden="true" />
                {t(hero.primaryCta)}
              </a>
              <a
                href="#contact"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 px-5 text-base')}
              >
                {t(hero.secondaryCta)}
              </a>
            </div>
          </Reveal>

          <Reveal delay={350}>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8">
              {hero.stats.map((stat) => (
                <div key={stat.value}>
                  <dt className="text-xs text-muted-foreground">{t(stat.label)}</dt>
                  <dd className="mt-1 text-xl font-bold text-primary sm:text-2xl" dir="ltr">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="animate-float-slow relative aspect-4/5 overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
            {photos.hero.src ? (
              <Image
                src={photos.hero.src}
                alt={t(photos.hero.alt)}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-primary/25 via-card to-card">
                <span aria-hidden="true" dir="ltr" className="text-7xl font-bold text-primary">
                  AE
                </span>
              </div>
            )}
          </div>
          <div className="absolute -bottom-5 start-4 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-lg backdrop-blur">
            <p className="text-xs text-muted-foreground">{t(ui.supportedGenerations)}</p>
            <p className="text-lg font-bold" dir="ltr">
              MP1 – MP5
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
