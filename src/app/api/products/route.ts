import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/auth';
import { mapProductToDTO, queryProducts } from '@/lib/catalog';
import { prisma } from '@/lib/prisma';

const createProductSchema = z.object({
  name: z.string().trim().min(2).max(120),
  brand: z.string().trim().min(2).max(80).default('Kanhaiya Atelier'),
  category: z.enum(['EYEGLASSES', 'SUNGLASSES', 'CONTACT_LENSES', 'KIDS_EYEWEAR', 'ACCESSORIES']),
  frameShape: z.string().trim().min(2).max(40),
  material: z.string().trim().min(2).max(40),
  gender: z.enum(['UNISEX', 'MEN', 'WOMEN', 'KIDS']).default('UNISEX'),
  priceInr: z.coerce.number().int().min(100).max(200000),
  compareAtInr: z.coerce.number().int().min(100).max(250000).nullable().optional(),
  sku: z.string().trim().min(3).max(40),
  stockCount: z.coerce.number().int().min(0).max(1000).default(15),
  frameWidthMm: z.coerce.number().int().min(10).max(180).default(138),
  lensWidthMm: z.coerce.number().int().min(0).max(80).default(50),
  bridgeWidthMm: z.coerce.number().int().min(0).max(35).default(18),
  templeLengthMm: z.coerce.number().int().min(0).max(170).default(142),
  fitSize: z.string().trim().min(2).max(40).default('Medium'),
  badge: z.string().trim().max(30).nullable().optional(),
  featured: z.boolean().default(false),
  description: z.string().trim().min(10).max(1000),
  clinicalNotes: z.string().trim().max(500).nullable().optional(),
  imageUrl: z.string().trim().min(1).default('/images/frame-panto-tortoise.jpg'),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const products = await queryProducts({
    category: searchParams.get('category') || undefined,
    shape: searchParams.get('shape') || undefined,
    material: searchParams.get('material') || undefined,
    gender: searchParams.get('gender') || undefined,
    q: searchParams.get('q') || undefined,
    sort: searchParams.get('sort') || undefined,
    inStock: searchParams.get('inStock') === 'true',
  });
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid product payload' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug = d.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const created = await prisma.product.create({
      data: {
        slug,
        name: d.name,
        brand: d.brand,
        category: d.category,
        frameShape: d.frameShape,
        material: d.material,
        gender: d.gender,
        priceInr: d.priceInr,
        compareAtInr: d.compareAtInr ?? null,
        sku: d.sku,
        stockCount: d.stockCount,
        frameWidthMm: d.frameWidthMm,
        lensWidthMm: d.lensWidthMm,
        bridgeWidthMm: d.bridgeWidthMm,
        templeLengthMm: d.templeLengthMm,
        fitSize: d.fitSize,
        badge: d.badge || null,
        featured: d.featured,
        description: d.description,
        clinicalNotes: d.clinicalNotes || null,
        imageUrl: d.imageUrl,
        variantsJson: JSON.stringify([
          { name: 'Signature Finish', hex: '#2B323C', imageUrl: d.imageUrl },
        ]),
      },
      include: { reviews: { select: { rating: true } } },
    });

    return NextResponse.json({ product: mapProductToDTO(created) }, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json({ error: 'Unable to create product (SKU may already exist)' }, { status: 400 });
  }
}
