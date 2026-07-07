import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2024-06-20',
});

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature') as string;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET as string;
  
  let event: Stripe.Event;
  const body = await req.text();

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId as string;
    const affiliateId = session.metadata?.affiliateId;

    // Update user subscription status
    await prisma.user.update({
      where: { id: userId },
      data: { isSubscribed: true },
    });

    // Process Affiliate Recurring Commission (e.g., 20% of MRR)
    if (affiliateId && session.amount_total) {
      const commissionRate = 0.20;
      const commission = (session.amount_total / 100) * commissionRate;

      await prisma.affiliate.update({
        where: { id: affiliateId },
        data: {
          totalEarnings: { increment: commission },
          pendingPayout: { increment: commission },
          activeReferrals: { increment: 1 }
        }
      });
    }
  }

  // Handle recurring payment (invoice.paid) for ongoing commissions
  if (event.type === 'invoice.paid') {
    const invoice = event.data.object as Stripe.Invoice;
    const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string);
    const affiliateId = subscription.metadata?.affiliateId;
    
    if (affiliateId && invoice.amount_paid) {
      const commissionRate = 0.20;
      const commission = (invoice.amount_paid / 100) * commissionRate;

      await prisma.affiliate.update({
        where: { id: affiliateId },
        data: {
          totalEarnings: { increment: commission },
          pendingPayout: { increment: commission }
        }
      });
    }
  }

  return NextResponse.json({ received: true });
}