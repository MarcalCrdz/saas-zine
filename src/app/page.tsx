// src/app/page.tsx
// Landing page da plataforma

import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* ── Header ──────────────────────────────────────────── */}
      <header className="border-b border-[var(--border)] px-8 py-5 flex items-center justify-between">
        <span className="font-serif text-xl tracking-tight">Zine</span>
        <nav className="flex items-center gap-6">
          <Link href="/dashboard" className="label hover:text-[var(--ink)] transition-colors">
            Dashboard
          </Link>
        </nav>
      </header>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="flex-1 flex flex-col items-center justify-center px-8 py-24 text-center">
        <p className="label mb-6">Distribuição de zines digitais</p>

        <h1
          className="font-serif text-[clamp(3rem,8vw,7rem)] leading-none tracking-tight mb-8 animate-fade-up"
          style={{ animationDelay: '0.1s', opacity: 0 }}
        >
          Sua revista.
          <br />
          <span style={{ color: 'var(--accent)' }}>Sua audiência.</span>
        </h1>

        <p
          className="max-w-md text-sm leading-relaxed text-[var(--muted)] mb-12 animate-fade-up"
          style={{ animationDelay: '0.25s', opacity: 0 }}
        >
          Publique edições mensais em PDF, distribua para assinantes via e-mail
          e acompanhe quem realmente lê.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 animate-fade-up"
          style={{ animationDelay: '0.4s', opacity: 0 }}
        >
          <Link href="/dashboard" className="btn-primary">
            Começar agora
          </Link>
          <Link href="#como-funciona" className="btn-secondary">
            Como funciona
          </Link>
        </div>
      </section>

      {/* ── Como funciona ───────────────────────────────────── */}
      <section id="como-funciona" className="border-t border-[var(--border)] px-8 py-20">
        <p className="label mb-12 text-center">Como funciona</p>

        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12">
          {[
            { n: '01', title: 'Publique', desc: 'Suba o PDF da sua edição mensal e defina capa e descrição.' },
            { n: '02', title: 'Distribua', desc: 'Seus assinantes recebem o link no e-mail automaticamente.' },
            { n: '03', title: 'Acompanhe', desc: 'Veja quem abriu, quem clicou e como sua audiência cresce.' },
          ].map((step) => (
            <div key={step.n} className="flex flex-col gap-4">
              <span className="font-serif text-5xl text-[var(--border)]">{step.n}</span>
              <h3 className="font-serif text-2xl">{step.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-[var(--border)] px-8 py-6 flex items-center justify-between">
        <span className="label">Zine SaaS</span>
        <span className="label">{new Date().getFullYear()}</span>
      </footer>

    </main>
  )
}
