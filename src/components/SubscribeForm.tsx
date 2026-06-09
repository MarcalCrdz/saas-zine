'use client'
// src/components/SubscribeForm.tsx
// Formulário de assinatura — chama a API route /api/subscribe

import { useState } from 'react'

interface Props {
  creatorSlug: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function SubscribeForm({ creatorSlug }: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit() {
    if (!email.trim()) return

    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), creatorSlug }),
      })

      const json = await res.json()

      if (json.success) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(json.error ?? 'Algo deu errado.')
      }
    } catch {
      setStatus('error')
      setMessage('Erro de conexão. Tente novamente.')
    }
  }

  if (status === 'success') {
    return (
      <div className="animate-fade-in text-sm text-[var(--accent)]">
        Verifique seu e-mail para confirmar a assinatura.
      </div>
    )
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 max-w-md">
      <div className="flex-1">
        <input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          disabled={status === 'loading'}
          aria-label="Seu e-mail"
        />
        {status === 'error' && (
          <p className="text-xs text-[var(--accent)] mt-2">{message}</p>
        )}
      </div>
      <button
        className="btn-primary shrink-0"
        onClick={handleSubmit}
        disabled={status === 'loading' || !email.trim()}
      >
        {status === 'loading' ? 'Enviando…' : 'Assinar'}
      </button>
    </div>
  )
}
