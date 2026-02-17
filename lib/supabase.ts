import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Prompt = {
  id: string
  title: string
  description: string
  category: string
  price: number
  preview_content: string
  full_content: string
  author_email: string
  sales_count: number
  created_at: string
}

export type Sale = {
  id: string
  prompt_id: string
  buyer_email: string
  amount: number
  stripe_payment_id: string
  created_at: string
}
