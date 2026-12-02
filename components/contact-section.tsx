'use client'

import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useI18n } from '@/components/i18n-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { buttonVariants } from '@/components/ui/button'
import { contacts, location, sections, ui, workingHours } from '@/lib/content'
import { cn } from '@/lib/utils'

export function ContactSection() {
  const { t } = useI18n()

  return (
    <section id="contact" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading {...sections.contact} />

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {contacts.map((contact, index) => (
            <li key={contact.international}>
              <Reveal delay={index * 100} className="h-full">
                <article className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold">{t(contact.name)}</h3>
                  <p className="text-3xl font-bold tabular-nums" dir="ltr">
                    {contact.phone}
                  </p>
                  <div className="mt-auto grid gap-2 sm:grid-cols-2">
                    <a
                      href={`tel:+${contact.international}`}
                      className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11')}
                    >
                      <Phone aria-hidden="true" />
                      {t(ui.call)}
                    </a>
                    <a
                      href={`https://wa.me/${contact.international}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ size: 'lg' }), 'h-11')}
                    >
                      <MessageCircle aria-hidden="true" />
                      {t(ui.whatsapp)}
                    </a>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-lg font-semibold">{t(ui.address)}</h3>
              <p className="leading-relaxed text-muted-foreground">{t(location.address)}</p>
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'secondary' }), 'mt-auto w-fit')}
              >
                {t(ui.openMap)}
              </a>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Clock aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-lg font-semibold">{t(ui.workingHours)}</h3>
              <p className="text-lg font-medium">{t(workingHours.hours)}</p>
              <p className="text-muted-foreground">{t(workingHours.dayOff)}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
