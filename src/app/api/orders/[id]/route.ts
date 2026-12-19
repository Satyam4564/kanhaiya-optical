import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const patchOrderSchema = z.object({
  orderStatus: z
    .enum(['PLACED', 'LENS_LAB', 'QUALITY_CHECK', 'READY', 'DELIVERED', 'CANCELLED'])
    .optional(),
  paymentStatus: z.enum(['PENDING', 'PAID']).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = patchOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid order update payload' }, { status: 400 });
  }

  const updated = await prisma.order.update({
    where: { id },
    data: parsed.data,
    include: { items: true },
  });

  return NextResponse.json({ order: updated });
}
