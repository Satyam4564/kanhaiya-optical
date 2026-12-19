import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { indianPhoneRegex } from '@/lib/validation';
import { generateReferenceCode } from '@/lib/pricing';

const appointmentEnquirySchema = z.object({
  customerName: z.string().trim().min(2, 'Please enter your name').max(100),
  phoneNumber: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number'),
  requestedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Please select a valid date'),
  preferredTime: z.string().trim().min(2, 'Please select a preferred time').max(40),
  serviceType: z.string().trim().min(2, 'Please select a service').max(80),
  message: z.string().trim().max(500).optional().default(''),
  website: z.string().max(0).optional().default(''), // honeypot spam check
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`appt-enquiry:${ip}`, 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = appointmentEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Please check all required fields.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    if (d.website) {
      return NextResponse.json({ ok: true }); // silent honeypot drop
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const res = await fetch(`${supabaseUrl}/rest/v1/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          customer_name: d.customerName,
          phone_number: d.phoneNumber,
          requested_date: d.requestedDate,
          preferred_time: d.preferredTime,
          service_type: d.serviceType,
          message: d.message || null,
          status: 'PENDING_CONFIRMATION',
        }),
      });

      if (!res.ok) {
        throw new Error(`Supabase insert failed: ${res.status}`);
      }
    } else {
      await prisma.appointment.create({
        data: {
          bookingCode: generateReferenceCode('KEC'),
          patientName: d.customerName,
          phone: d.phoneNumber,
          serviceType: d.serviceType,
          preferredDate: d.requestedDate,
          timeSlot: d.preferredTime,
          notes: d.message || null,
          status: 'PENDING_CONFIRMATION',
        },
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          'Enquiry received. Our Sector-44, Noida store will contact you on your mobile number to confirm your appointment.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Appointment enquiry error:', error);
    return NextResponse.json(
      { error: 'Unable to submit enquiry right now. Please call us directly.' },
      { status: 500 }
    );
  }
}
