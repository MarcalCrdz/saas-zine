// src/app/dashboard/page.tsx
// Painel do criador — lista edições, contagem de assinantes, acesso ao upload

import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Link from 'next/link'
import type { Zine } from '@/types'

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()

  // Verifica sessão
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Busca o perfil do criador
  const { data: creator } = await supabase
    .from('creators')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!creator) redirect('/onboarding')

  // Busca as edições
  const { data: zines } = await supabase
    .from('zines')
    .select('*')
    .eq('creator_id', creator.id)
    .order('edition', { ascending: false })

  // Conta assinantes confirmados
  const { count: subscriberCount } = await supabase
    .from('subscribers')
    .select('id', { count: 'exact', head: true })
    .eq('creator_id', creator.id)
    .eq('confirmed', true)

  return (
    <main className="min-h-screen">

      {/* ── Header ──────────────────────────────────────────── */}
      <header className="border-b border-[var(--border)] px-8 py-5 flex items-center justify-between">
        <span className="font-serif text-xl tracking-tight">Zine</span>
        <div className="flex items-center gap-6">
          <Link href={`/${creator.slug}`} className="label hover:text-[var(--ink)] transition-colors" target="_blank">
            Ver página pública ↗
          </Link>
          <form action="/api/logout" method="POST">
            <button type="submit" className="label hover:text-[var(--ink)] transition-colors cursor-pointer">
              Sair
            </button>
          </form>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-8 py-16">

        {/* ── Saudação ────────────────────────────────────────── */}
        <section className="mb-16 animate-fade-up" style={{ opacity: 0 }}>
          <p className="label mb-3">Dashboard</p>
          <h1 className="font-serif text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight">
            {creator.name}
          </h1>
        </section>

        {/* ── Métricas rápidas ──────────────────────────────── */}
        <section
          className="grid grid-cols-2 sm:grid-cols-3 gap-px border border-[var(--border)] mb-16 animate-fade-up"
          style={{ animationDelay: '0.1s', opacity: 0 }}
        >
          {[
            { label: 'Assinantes', value: subscriberCount ?? 0 },
            { label: 'Edições', value: zines?.length ?? 0 },
            { label: 'Slug', value: `/${creator.slug}` },
          ].map((stat) => (
            <div key={stat.label} className="bg-[var(--paper-2)] px-6 py-5">
              <p className="label mb-2">{stat.label}</p>
              <p className="font-serif text-3xl">{stat.value}</p>
            </div>
          ))}
        </section>

        <hr className="divider" />

        {/* ── Ações ─────────────────────────────────────────── */}
        <section className="my-12 flex gap-4 animate-fade-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          <Link href="/dashboard/upload" className="btn-primary">
            + Nova edição
          </Link>
          <Link href="/dashboard/stats" className="btn-secondary">
            Ver analytics
          </Link>
        </section>

        <hr className="divider" />

        {/* ── Lista de edições ──────────────────────────────── */}
        <section className="mt-12">
          <p className="label mb-8">Edições publicadas</p>

          {zines && zines.length > 0 ? (
            <div className="flex flex-col gap-px border border-[var(--border)]">
              {(zines as Zine[]).map((zine) => (
                <div
                  key={zine.id}
                  className="bg-[var(--paper-2)] px-6 py-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="label mb-1">
                      Edição {zine.edition.toString().padStart(2, '0')} ·{' '}
                      {new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' }).format(
                        new Date(zine.published_at)
                      )}
                    </p>
                    <p className="font-serif text-lg">{zine.title}</p>
                  </div>
                  <Link
                    href={`/dashboard/stats?zine=${zine.id}`}
                    className="label shrink-0 hover:text-[var(--ink)] transition-colors"
                  >
                    Stats →
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--muted)]">
              Nenhuma edição publicada ainda.{' '}
              <Link href="/dashboard/upload" className="underline underline-offset-2">
                Publicar a primeira
              </Link>
            </p>
          )}
        </section>

      </div>
    </main>
  )
}
