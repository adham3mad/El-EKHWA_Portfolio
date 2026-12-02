'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ImageIcon, X, ZoomIn } from 'lucide-react'
import { useI18n } from '@/components/i18n-provider'
import { ui, type Bilingual } from '@/lib/content'
import { cn } from '@/lib/utils'

type MediaFrameProps = {
  src: string | null
  alt: Bilingual
  sizes: string
  className?: string
}

export function MediaFrame({ src, alt, sizes, className }: MediaFrameProps) {
  const { t } = useI18n()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const label = t(alt)

  if (!src) {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-xl border border-border bg-linear-to-br from-primary/15 via-card to-muted',
          className,
        )}
      >
        <span className="absolute inset-0 grid place-items-center">
          <ImageIcon aria-hidden="true" className="size-8 text-primary/60" />
        </span>
      </div>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`${t(ui.viewPhoto)}: ${label}`}
        className={cn(
          'group relative block overflow-hidden rounded-xl border border-border bg-muted shadow-sm transition-all duration-300 hover:border-primary/60 hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
          className,
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute end-2 bottom-2 grid size-8 translate-y-2 place-items-center rounded-full bg-background/90 text-foreground opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          <ZoomIn className="size-4" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto w-[min(94vw,68rem)] bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0 open:zoom-in-95"
      >
        <div className="relative">
          <div className="relative h-[72vh] w-full">
            <Image src={src} alt={label} fill sizes="94vw" className="object-contain" />
          </div>
          <p className="mt-3 text-center text-sm text-white/85">{label}</p>
          <form method="dialog" className="absolute end-2 top-2">
            <button
              type="submit"
              aria-label={t(ui.closePreview)}
              className="grid size-10 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:ring-3 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </form>
        </div>
      </dialog>
    </>
  )
}
