// src/app/api/subscribe/route.ts
// Recebe o formulário de assinatura, salva no banco e dispara e-mail de confirmação

import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { resend, confirmationEmail } from '@/lib/resend'

export async function POST(req: NextRequest) {
  try {
    const { email, creatorSlug } = await req.json()

    // Validação básica
    if (!email || !creatorSlug) {
      return NextResponse.json({ success: false, error: 'Dados incompletos.' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: 'E-mail inválido.' }, { status: 400 })
    }

    const supabase = createAdminClient()

    // Busca o criador pelo slug
    const { data: creator, error: creatorError } = await supabase
      .from('creators')
      .select('id, name, slug')
      .eq('slug', creatorSlug)
      .single()

    if (creatorError || !creator) {
      return NextResponse.json({ success: false, error: 'Criador não encontrado.' }, { status: 404 })
    }

    // Verifica se já existe assinante (mesmo e-mail + creator)
    const { data: existing } = await supabase
      .from('subscribers')
      .select('id, confirmed')
      .eq('creator_id', creator.id)
      .eq('email', email)
      .single()

    if (existing?.confirmed) {
      return NextResponse.json({ success: false, error: 'Este e-mail já está inscrito.' }, { status: 409 })
    }

    let confirmToken: string

    if (existing && !existing.confirmed) {
      // Já existe mas não confirmou — reenvia o token existente
      const { data: sub } = await supabase
        .from('subscribers')
        .select('confirm_token')
        .eq('id', existing.id)
        .single()
      confirmToken = sub!.confirm_token!
    } else {
      // Novo assinante — insere no banco
      const { data: newSub, error: insertError } = await supabase
        .from('subscribers')
        .insert({ creator_id: creator.id, email })
        .select('confirm_token')
        .single()

      if (insertError || !newSub) {
        console.error('Erro ao inserir assinante:', insertError)
        return NextResponse.json({ success: false, error: 'Erro interno.' }, { status: 500 })
      }

      confirmToken = newSub.confirm_token!
    }

    // Monta URL de confirmação
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'
    const confirmUrl = `${baseUrl}/api/confirm?token=${confirmToken}`

    // Dispara e-mail de confirmação via Resend
    const emailContent = confirmationEmail({
      creatorName: creator.name,
      zineSlug: creator.slug,
      confirmUrl,
    })

    const { error: emailError } = await resend.emails.send({
      from: 'Zine SaaS <noreply@seudominio.com>', // trocar pelo domínio verificado no Resend
      to: email,
      subject: emailContent.subject,
      html: emailContent.html,
    })

    if (emailError) {
      console.error('Erro ao enviar e-mail:', emailError)
      return NextResponse.json({ success: false, error: 'Erro ao enviar e-mail de confirmação.' }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: null })

  } catch (err) {
    console.error('Erro inesperado:', err)
    return NextResponse.json({ success: false, error: 'Erro interno.' }, { status: 500 })
  }
}
