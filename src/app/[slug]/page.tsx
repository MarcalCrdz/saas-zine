// src/app/[slug]/page.tsx
// Página pública do criador — lista edições e formulário de assinatura

import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import ZineCard from '@/components/ZineCard'
import SubscribeForm from '@/components/SubscribeForm'
import type { Creator, Zine } from '@/types'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ confirmed?: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: creator } = await supabase
    .from('creators')
    .select('name, bio')
    .eq('slug', slug)
    .single()

  if (!creator) return { title: 'Zine não encontrado' }

  return {
    title: `${creator.name} — Zine`,
    description: creator.bio ?? `Assine o zine de ${creator.name}`,
  }
}

export default async function ZinePage({ params, searchParams }: Props) {
  const { slug } = await params
  const { confirmed } = await searchParams

  const supabase = await createServerSupabaseClient()

  // Busca o criador pelo slug
  const { data: creator } = await supabase
    .from('creators')
    .select('*')
    .eq('slug', slug)
    .single<Creator>()

  if (!creator) notFound()

  // Busca todas as edições publicadas
  const { data: zines } = await supabase
    .from('zines')
    .select('*')
    .eq('creator_id', creator.id)
    .order('edition', { ascending: false })

  return (
    <main className="min-h-screen">

      {/* ── Header ──────────────────────────────────────────── */}
      <header className="border-b border-[var(--border)] px-8 py-5">
        <a href="/" className="label hover:text-[var(--ink)] transition-colors">
          ← Zine
        </a>
      </header>

      <div className="max-w-3xl mx-auto px-8 py-16">

        {/* ── Confirmação ─────────────────────────────────── */}
        {confirmed === 'true' && (
          <div className="mb-12 px-5 py-4 border border-[var(--accent)] text-sm text-[var(--accent)]">
            Assinatura confirmada. Você receberá as próximas edições por e-mail.
          </div>
        )}

        {/* ── Identidade do criador ────────────────────────── */}
        <section className="mb-16 animate-fade-up" style={{ opacity: 0 }}>
          <p className="label mb-3">{creator.slug}</p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-tight mb-6">
            {creator.name}
          </h1>
          {creator.bio && (
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
              {creator.bio}
            </p>
          )}
        </section>

        <hr className="divider" />

        {/* ── Formulário de assinatura ─────────────────────── */}
        <section className="my-12 animate-fade-up" style={{ animationDelay: '0.15s', opacity: 0 }}>
          <p className="label mb-6">Assinar — receba cada edição no e-mail</p>
          <SubscribeForm creatorSlug={creator.slug} />
        </section>

        <hr className="divider" />

        {/* ── Edições ──────────────────────────────────────── */}
        <section className="mt-12">
          <p className="label mb-8">
            {zines && zines.length > 0
              ? `${zines.length} edição${zines.length !== 1 ? 'ões' : ''}`
              : 'Nenhuma edição ainda'}
          </p>

          {zines && zines.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {(zines as Zine[]).map((zine, i) => (
                <ZineCard key={zine.id} zine={zine} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--muted)]">
              A primeira edição está a caminho.
            </p>
          )}
        </section>

      </div>
    </main>
  )
}
