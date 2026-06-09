// src/lib/resend.ts
// Wrapper do cliente Resend para e-mails transacionais

import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY)

// ── Template: e-mail de confirmação de assinatura ──────────────────────────
export function confirmationEmail(opts: {
  creatorName: string
  zineSlug: string
  confirmUrl: string
}) {
  return {
    subject: `Confirme sua assinatura — ${opts.creatorName}`,
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 520px; margin: 0 auto; padding: 40px 24px; color: #111;">
        <p style="font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: #888; margin: 0 0 32px;">
          ${opts.creatorName}
        </p>
        <h1 style="font-size: 28px; font-weight: normal; margin: 0 0 24px; line-height: 1.2;">
          Confirme sua assinatura
        </h1>
        <p style="font-size: 16px; line-height: 1.6; color: #444; margin: 0 0 32px;">
          Você solicitou assinar o zine. Clique no botão abaixo para confirmar seu e-mail
          e receber as próximas edições.
        </p>
        <a href="${opts.confirmUrl}"
           style="display: inline-block; background: #111; color: #fff; padding: 14px 28px;
                  text-decoration: none; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase;">
          Confirmar assinatura
        </a>
        <p style="font-size: 12px; color: #aaa; margin: 40px 0 0; line-height: 1.5;">
          Se você não solicitou essa assinatura, ignore este e-mail.
          O link expira em 48 horas.
        </p>
      </div>
    `,
  }
}

// ── Template: nova edição disponível ──────────────────────────────────────
export function newEditionEmail(opts: {
  creatorName: string
  zineTitle: string
  edition: number
  description: string
  coverUrl: string | null
  pdfUrl: string
  trackClickUrl: string
}) {
  return {
    subject: `Edição ${opts.edition}: ${opts.zineTitle} — ${opts.creatorName}`,
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 520px; margin: 0 auto; padding: 40px 24px; color: #111;">
        <p style="font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: #888; margin: 0 0 8px;">
          ${opts.creatorName} · Edição ${opts.edition}
        </p>
        <h1 style="font-size: 32px; font-weight: normal; margin: 0 0 24px; line-height: 1.1;">
          ${opts.zineTitle}
        </h1>
        ${opts.coverUrl ? `<img src="${opts.coverUrl}" alt="Capa" style="width: 100%; margin-bottom: 24px; display: block;" />` : ''}
        <p style="font-size: 16px; line-height: 1.6; color: #444; margin: 0 0 32px;">
          ${opts.description ?? ''}
        </p>
        <a href="${opts.trackClickUrl}"
           style="display: inline-block; background: #111; color: #fff; padding: 14px 28px;
                  text-decoration: none; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase;">
          Ler edição
        </a>
      </div>
    `,
  }
}
