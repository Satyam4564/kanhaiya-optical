import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const patchInquirySchema = z.object({
  status: z.enum(['NEW', 'REPLIED', 'CLOSED']),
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
  const parsed = patchInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  const updated = await prisma.contactInquiry.update({
    where: { id },
    data: { status: parsed.data.status },
  });

  return NextResponse.json({ inquiry: updated });
}
