'use client'
// src/components/ZineCard.tsx
// Card de uma edição do zine na página pública

import type { Zine } from '@/types'
import Image from 'next/image'

interface Props {
  zine: Zine
  index: number
}

export default function ZineCard({ zine, index }: Props) {
  const date = new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(zine.published_at))

  return (
    <article
      className="zine-card animate-fade-up"
      style={{ animationDelay: `${0.1 * index}s`, opacity: 0 }}
    >
      {/* Capa */}
      <div className="aspect-[3/4] bg-[var(--paper-2)] overflow-hidden relative">
        {zine.cover_url ? (
          <Image
            src={zine.cover_url}
            alt={`Capa: ${zine.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        ) : (
          <div className="w-full h-full flex items-end p-5">
            <span className="font-serif text-3xl leading-tight text-[var(--border)]">
              {zine.edition.toString().padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      {/* Informações */}
      <div className="p-5 border-t border-[var(--border)]">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h2 className="font-serif text-xl leading-tight">{zine.title}</h2>
          <span className="label shrink-0">#{zine.edition.toString().padStart(2, '0')}</span>
        </div>
        {zine.description && (
          <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2 mb-3">
            {zine.description}
          </p>
        )}
        <p className="label">{date}</p>
      </div>
    </article>
  )
}
