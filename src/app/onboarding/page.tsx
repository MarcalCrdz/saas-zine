'use client'
// src/app/onboarding/page.tsx
// Setup inicial do criador — preenche nome, slug e bio

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

type Status = 'idle' | 'loading' | 'error'

export default function OnboardingPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [bio, setBio] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const supabase = createClient()

  // Gera slug automático a partir do nome
  function handleNameChange(value: string) {
    setName(value)
    const autoSlug = value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
    setSlug(autoSlug)
  }

  async function handleSubmit() {
    if (!name.trim() || !slug.trim()) return

    setStatus('loading')
    setError('')

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    // Valida slug: apenas letras minúsculas, números e hífens
    const slugRegex = /^[a-z0-9-]+$/
    if (!slugRegex.test(slug)) {
      setStatus('error')
      setError('Slug inválido. Use apenas letras minúsculas, números e hífens.')
      return
    }

    const { error: insertError } = await supabase
      .from('creators')
      .insert({
        id: user.id,
        email: user.email,
        name: name.trim(),
        slug: slug.trim(),
        bio: bio.trim() || null,
      })

    if (insertError) {
      setStatus('error')
      if (insertError.code === '23505') {
        setError('Este slug já está em uso. Escolha outro.')
      } else {
        setError('Erro ao criar perfil. Tente novamente.')
      }
      return
    }

    router.push('/dashboard')
  }

  return (
    <main className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm animate-fade-up" style={{ opacity: 0 }}>
          <p className="label mb-4">Bem-vindo</p>
          <h1 className="font-serif text-4xl mb-2">Configure seu zine</h1>
          <p className="text-sm text-[var(--muted)] mb-10">
            Essas informações aparecem na sua página pública.
          </p>

          <div className="flex flex-col gap-8">
            <div>
              <label className="label block mb-3">Seu nome</label>
              <input
                type="text"
                placeholder="Pedro Marçal"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                disabled={status === 'loading'}
              />
            </div>

            <div>
              <label className="label block mb-3">Slug da página</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)] text-sm">zine.app/</span>
                <input
                  type="text"
                  placeholder="pedro-marcal"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase())}
                  disabled={status === 'loading'}
                />
              </div>
              <p className="text-xs text-[var(--muted)] mt-2">
                URL pública do seu zine. Não pode ser alterado depois.
              </p>
            </div>

            <div>
              <label className="label block mb-3">Bio (opcional)</label>
              <textarea
                placeholder="Uma linha sobre o seu zine…"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                disabled={status === 'loading'}
                rows={3}
                className="resize-none"
                style={{
                  borderBottom: '1px solid var(--border)',
                  padding: '8px 0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '14px',
                  width: '100%',
                  background: 'transparent',
                  outline: 'none',
                  color: 'var(--ink)',
                }}
              />
            </div>

            {status === 'error' && (
              <p className="text-xs text-[var(--accent)]">{error}</p>
            )}

            <button
              className="btn-primary w-full justify-center"
              onClick={handleSubmit}
              disabled={status === 'loading' || !name.trim() || !slug.trim()}
            >
              {status === 'loading' ? 'Salvando…' : 'Criar meu zine'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
