import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const patchAppointmentSchema = z.object({
  status: z.enum(['CONFIRMED', 'COMPLETED', 'CANCELLED', 'RESCHEDULED']).optional(),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  timeSlot: z.string().min(3).max(20).optional(),
  phoneVerification: z.string().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const session = await getAdminSession();
  const body = await request.json();
  const parsed = patchAppointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid appointment update payload' }, { status: 400 });
  }

  const existing = await prisma.appointment.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
  }

  // Either authenticated admin OR patient cancelling with matching phone last 4+ digits
  if (!session) {
    const cleanExpected = existing.phone.replace(/\D/g, '').slice(-10);
    const cleanProvided = (parsed.data.phoneVerification || '').replace(/\D/g, '').slice(-10);
    if (!cleanProvided || cleanExpected !== cleanProvided || parsed.data.status !== 'CANCELLED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const updated = await prisma.appointment.update({
    where: { id },
    data: {
      ...(parsed.data.status ? { status: parsed.data.status } : {}),
      ...(parsed.data.preferredDate ? { preferredDate: parsed.data.preferredDate } : {}),
      ...(parsed.data.timeSlot ? { timeSlot: parsed.data.timeSlot } : {}),
    },
  });

  return NextResponse.json({ appointment: updated });
}
