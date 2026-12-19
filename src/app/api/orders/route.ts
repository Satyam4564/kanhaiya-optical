import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { calculateOrderPricing, generateReferenceCode } from '@/lib/pricing';
import { prisma } from '@/lib/prisma';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createOrderSchema } from '@/lib/validation';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`order:${ip}`, 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many checkout attempts. Retry in ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid checkout information' },
        { status: 400 }
      );
    }

    const input = parsed.data;

    const order = await prisma.$transaction(async (tx) => {
      const resolvedItems: {
        productId: string;
        productName: string;
        variantColor: string;
        quantity: number;
        unitPriceInr: number;
        lensPackageId: string | null;
        lensPackageName: string | null;
        lensPriceInr: number;
        visionType: string;
        prescriptionJson: string | null;
      }[] = [];

      for (const item of input.items) {
        const product = await tx.product.findUnique({ where: { id: item.productId } });
        if (!product) {
          throw new Error(`PRODUCT_NOT_FOUND:${item.productId}`);
        }
        if (product.stockCount < item.quantity) {
          throw new Error(`OUT_OF_STOCK:${product.name}`);
        }

        let lensPackageId: string | null = null;
        let lensPackageName: string | null = null;
        let lensPriceInr = 0;

        if (item.visionType !== 'FRAME_ONLY' && item.lensPackageId) {
          const lensPkg = await tx.lensPackage.findUnique({
            where: { id: item.lensPackageId },
          });
          if (!lensPkg) {
            throw new Error('LENS_NOT_FOUND');
          }
          lensPackageId = lensPkg.id;
          lensPackageName = lensPkg.name;
          lensPriceInr = lensPkg.priceInr;
        }

        await tx.product.update({
          where: { id: product.id },
          data: { stockCount: { decrement: item.quantity } },
        });

        resolvedItems.push({
          productId: product.id,
          productName: product.name,
          variantColor: item.variantColor,
          quantity: item.quantity,
          unitPriceInr: product.priceInr,
          lensPackageId,
          lensPackageName,
          lensPriceInr,
          visionType: item.visionType,
          prescriptionJson: item.prescription ? JSON.stringify(item.prescription) : null,
        });
      }

      const pricing = calculateOrderPricing(
        resolvedItems.map((r) => ({
          unitPriceInr: r.unitPriceInr,
          lensPriceInr: r.lensPriceInr,
          quantity: r.quantity,
        })),
        input.deliveryMethod,
        input.promoCode
      );

      const orderNumber = generateReferenceCode('ORD');
      const hasLenses = resolvedItems.some((i) => i.lensPriceInr > 0);

      return tx.order.create({
        data: {
          orderNumber,
          customerName: input.customerName,
          phone: input.phone,
          email: input.email,
          addressLine: input.addressLine,
          city: input.city,
          state: input.state,
          pincode: input.pincode,
          deliveryMethod: input.deliveryMethod,
          paymentMethod: input.paymentMethod,
          paymentStatus: input.paymentMethod === 'CARD_ONLINE' ? 'PAID' : 'PENDING',
          orderStatus: hasLenses ? 'PLACED' : 'READY',
          subtotalInr: pricing.subtotalInr,
          lensTotalInr: pricing.lensTotalInr,
          discountInr: pricing.discountInr,
          shippingInr: pricing.shippingInr,
          totalInr: pricing.totalInr,
          promoCode: pricing.appliedPromo,
          notes: input.notes || null,
          items: {
            create: resolvedItems,
          },
        },
        include: { items: true },
      });
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.startsWith('OUT_OF_STOCK:')) {
        const name = error.message.split(':')[1];
        return NextResponse.json(
          { error: `Insufficient stock for ${name}. Please reduce quantity.` },
          { status: 409 }
        );
      }
      if (error.message.startsWith('PRODUCT_NOT_FOUND:') || error.message === 'LENS_NOT_FOUND') {
        return NextResponse.json(
          { error: 'One or more selected eyewear items are no longer available.' },
          { status: 400 }
        );
      }
    }
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Unable to complete order' }, { status: 500 });
  }
}
