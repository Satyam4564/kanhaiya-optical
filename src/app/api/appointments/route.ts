import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { generateReferenceCode } from '@/lib/pricing';
import { prisma } from '@/lib/prisma';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createAppointmentSchema } from '@/lib/validation';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const appointments = await prisma.appointment.findMany({
    orderBy: [{ preferredDate: 'asc' }, { createdAt: 'desc' }],
  });
  return NextResponse.json({ appointments });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`appt:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = createAppointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Please check all appointment fields' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const todayStr = new Date().toISOString().split('T')[0];
    if (data.preferredDate < todayStr) {
      return NextResponse.json(
        { error: 'Please select today or a future date for your eye exam.' },
        { status: 400 }
      );
    }

    const appointment = await prisma.$transaction(async (tx) => {
      const conflict = await tx.appointment.findFirst({
        where: {
          preferredDate: data.preferredDate,
          timeSlot: data.timeSlot,
          status: { in: ['CONFIRMED', 'RESCHEDULED'] },
        },
      });

      if (conflict) {
        throw new Error('SLOT_TAKEN');
      }

      const bookingCode = generateReferenceCode('KEC');
      return tx.appointment.create({
        data: {
          bookingCode,
          patientName: data.patientName,
          phone: data.phone,
          email: data.email || null,
          age: data.age ?? null,
          serviceType: data.serviceType,
          preferredDate: data.preferredDate,
          timeSlot: data.timeSlot,
          notes: data.notes || null,
          status: 'CONFIRMED',
        },
      });
    });

    return NextResponse.json({ appointment }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'SLOT_TAKEN') {
      return NextResponse.json(
        { error: 'That time slot was just booked. Please select another slot.' },
        { status: 409 }
      );
    }
    console.error('Appointment creation error:', error);
    return NextResponse.json({ error: 'Unable to schedule appointment' }, { status: 500 });
  }
}
