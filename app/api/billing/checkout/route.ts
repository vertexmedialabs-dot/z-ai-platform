import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2024-06-20',
});

export async function POST(req: Request) {
  try {
    const { userId, priceId, referralCode } = await req.json();
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    // Fetch Admin Settings for Stripe API verification (conceptual)
    // const stripeSettings = await prisma.adminSettings.findUnique({ where: { provider: 'Stripe' } });

    let affiliateId: string | undefined = undefined;
    if (referralCode) {
      const affiliate = await prisma.affiliate.findUnique({ where: { referralCode } });
      if (affiliate) affiliateId = affiliate.id;
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription', // or 'payment' for pay-as-you-go credits
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?canceled=true`,
      client_reference_id: userId,
      metadata: {
        userId,
        affiliateId: affiliateId || '',
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}