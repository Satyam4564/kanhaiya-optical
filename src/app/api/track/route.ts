import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '').slice(-10);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = (searchParams.get('code') || '').trim().toUpperCase();
  const phone = normalizePhone(searchParams.get('phone') || '');

  if (!code || phone.length < 4) {
    return NextResponse.json(
      { error: 'Enter your reference code (ORD- or KEC-) and registered phone number.' },
      { status: 400 }
    );
  }

  if (code.startsWith('ORD-')) {
    const order = await prisma.order.findUnique({
      where: { orderNumber: code },
      include: { items: true },
    });

    if (!order || !normalizePhone(order.phone).endsWith(phone)) {
      return NextResponse.json(
        { error: 'No matching order found for this order number and phone.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      type: 'ORDER',
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        city: order.city,
        state: order.state,
        deliveryMethod: order.deliveryMethod,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        subtotalInr: order.subtotalInr,
        lensTotalInr: order.lensTotalInr,
        discountInr: order.discountInr,
        shippingInr: order.shippingInr,
        totalInr: order.totalInr,
        createdAt: order.createdAt,
        items: order.items.map((item) => ({
          id: item.id,
          productName: item.productName,
          variantColor: item.variantColor,
          quantity: item.quantity,
          unitPriceInr: item.unitPriceInr,
          lensPackageName: item.lensPackageName,
          lensPriceInr: item.lensPriceInr,
          visionType: item.visionType,
        })),
      },
    });
  }

  if (code.startsWith('KEC-')) {
    const appointment = await prisma.appointment.findUnique({
      where: { bookingCode: code },
    });

    if (!appointment || !normalizePhone(appointment.phone).endsWith(phone)) {
      return NextResponse.json(
        { error: 'No matching eye exam appointment found for this booking code and phone.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      type: 'APPOINTMENT',
      appointment: {
        id: appointment.id,
        bookingCode: appointment.bookingCode,
        patientName: appointment.patientName,
        serviceType: appointment.serviceType,
        preferredDate: appointment.preferredDate,
        timeSlot: appointment.timeSlot,
        status: appointment.status,
        createdAt: appointment.createdAt,
      },
    });
  }

  return NextResponse.json(
    { error: 'Reference code must start with ORD- (order) or KEC- (appointment).' },
    { status: 400 }
  );
}
