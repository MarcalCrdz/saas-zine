// src/app/api/confirm/route.ts
// Confirma a assinatura via token enviado no e-mail

import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { redirect } from 'next/navigation'

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')

  if (!token) {
    return NextResponse.redirect(new URL('/?confirmed=invalid', req.url))
  }

  const supabase = createAdminClient()

  const { data: subscriber, error } = await supabase
    .from('subscribers')
    .update({ confirmed: true })
    .eq('confirm_token', token)
    .eq('confirmed', false)
    .select('id, creator_id')
    .single()

  if (error || !subscriber) {
    return NextResponse.redirect(new URL('/?confirmed=invalid', req.url))
  }

  // Busca o slug do criador para redirecionar para a página do zine
  const { data: creator } = await supabase
    .from('creators')
    .select('slug')
    .eq('id', subscriber.creator_id)
    .single()

  const slug = creator?.slug ?? ''
  return NextResponse.redirect(new URL(`/${slug}?confirmed=true`, req.url))
}
