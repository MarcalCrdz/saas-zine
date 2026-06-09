'use client'
// src/app/login/page.tsx
// Página de login do criador via Supabase Auth (magic link)

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'

type Status = 'idle' | 'loading' | 'sent' | 'error'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const supabase = createClient()

  async function handleLogin() {
    if (!email.trim()) return

    setStatus('loading')
    setError('')

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    })

    if (error) {
      setStatus('error')
      setError(error.message)
    } else {
      setStatus('sent')
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--border)] px-8 py-5">
        <Link href="/" className="label hover:text-[var(--ink)] transition-colors">
          ← Zine
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm animate-fade-up" style={{ opacity: 0 }}>
          <p className="label mb-4">Acesso</p>
          <h1 className="font-serif text-4xl mb-10">Entrar</h1>

          {status === 'sent' ? (
            <div className="text-sm text-[var(--accent)] animate-fade-in">
              Link enviado. Verifique seu e-mail para acessar o dashboard.
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <div>
                <label className="label block mb-3">E-mail</label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  disabled={status === 'loading'}
                  aria-label="E-mail"
                />
                {status === 'error' && (
                  <p className="text-xs text-[var(--accent)] mt-2">{error}</p>
                )}
              </div>

              <button
                className="btn-primary w-full justify-center"
                onClick={handleLogin}
                disabled={status === 'loading' || !email.trim()}
              >
                {status === 'loading' ? 'Enviando…' : 'Receber link de acesso'}
              </button>

              <p className="text-xs text-[var(--muted)] text-center">
                Sem senha. Você receberá um link mágico no e-mail.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
