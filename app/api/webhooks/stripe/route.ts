import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error) {
    console.error('Webhook signature verification failed:', error)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const promptId = session.metadata?.prompt_id
    const buyerEmail = session.metadata?.buyer_email
    const paymentIntentId = session.payment_intent as string

    try {
      // Record sale
      const { error: saleError } = await supabase.from('sales').insert({
        prompt_id: promptId,
        buyer_email: buyerEmail,
        amount: session.amount_total / 100, // Convert from cents
        stripe_payment_id: paymentIntentId,
      })

      if (saleError) throw saleError

      // Update sales count
      const { error: updateError } = await supabase.rpc('increment_sales_count', {
        prompt_id: promptId,
      })

      if (updateError) throw updateError

      console.log(`Sale recorded for prompt ${promptId} to ${buyerEmail}`)
    } catch (error) {
      console.error('Failed to record sale:', error)
      return NextResponse.json({ error: 'Failed to record sale' }, { status: 500 })
    }
  }

  return NextResponse.json({ received: true })
}
