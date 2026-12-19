import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createReviewSchema } from '@/lib/validation';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`review:${ip}`, 6, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Too many review submissions.' }, { status: 429 });
  }

  try {
    const body = await request.json();
    const parsed = createReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Please complete all review fields.' },
        { status: 400 }
      );
    }

    const product = await prisma.product.findUnique({ where: { id: parsed.data.productId } });
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const review = await prisma.review.create({
      data: {
        productId: parsed.data.productId,
        authorName: parsed.data.authorName,
        rating: parsed.data.rating,
        title: parsed.data.title,
        comment: parsed.data.comment,
        verified: false,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error('Review error:', error);
    return NextResponse.json({ error: 'Unable to submit review' }, { status: 500 });
  }
}
