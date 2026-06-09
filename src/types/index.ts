// src/types/index.ts
// Tipos TypeScript alinhados com o schema do banco

export type Creator = {
  id: string
  email: string
  name: string
  slug: string
  bio: string | null
  created_at: string
}

export type Zine = {
  id: string
  creator_id: string
  title: string
  description: string | null
  cover_url: string | null
  pdf_path: string | null
  edition: number
  published_at: string
  created_at: string
}

export type Subscriber = {
  id: string
  creator_id: string
  email: string
  confirmed: boolean
  confirm_token: string | null
  subscribed_at: string
}

export type Send = {
  id: string
  zine_id: string
  subscriber_id: string
  sent_at: string
  opened_at: string | null
  clicked_at: string | null
}

// Tipos para as respostas das API routes
export type ApiResponse<T = null> =
  | { success: true; data: T }
  | { success: false; error: string }

// Tipo para o painel de stats
export type ZineStats = {
  zine: Zine
  total_sent: number
  total_opened: number
  total_clicked: number
  open_rate: number
  click_rate: number
}
