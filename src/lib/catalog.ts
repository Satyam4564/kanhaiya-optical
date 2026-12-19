import { prisma } from './prisma';
import type { LensPackageDTO, ProductDTO, ProductVariant } from './types';

function safeParseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function mapProductToDTO(
  p: {
    id: string;
    slug: string;
    name: string;
    brand: string;
    category: string;
    frameShape: string;
    material: string;
    gender: string;
    priceInr: number;
    compareAtInr: number | null;
    sku: string;
    stockCount: number;
    frameWidthMm: number;
    lensWidthMm: number;
    bridgeWidthMm: number;
    templeLengthMm: number;
    fitSize: string;
    badge: string | null;
    featured: boolean;
    description: string;
    clinicalNotes: string | null;
    variantsJson: string;
    imageUrl: string;
    reviews?: { rating: number }[];
  }
): ProductDTO {
  const reviews = p.reviews ?? [];
  const reviewCount = reviews.length;
  const avgRating =
    reviewCount > 0
      ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviewCount).toFixed(1))
      : 5.0;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    brand: p.brand,
    category: p.category,
    frameShape: p.frameShape,
    material: p.material,
    gender: p.gender,
    priceInr: p.priceInr,
    compareAtInr: p.compareAtInr,
    sku: p.sku,
    stockCount: p.stockCount,
    frameWidthMm: p.frameWidthMm,
    lensWidthMm: p.lensWidthMm,
    bridgeWidthMm: p.bridgeWidthMm,
    templeLengthMm: p.templeLengthMm,
    fitSize: p.fitSize,
    badge: p.badge,
    featured: p.featured,
    description: p.description,
    clinicalNotes: p.clinicalNotes,
    variants: safeParseJson<ProductVariant[]>(p.variantsJson, []),
    imageUrl: p.imageUrl,
    avgRating,
    reviewCount,
  };
}

export async function getFeaturedProducts(limit = 6): Promise<ProductDTO[]> {
  const rows = await prisma.product.findMany({
    where: { featured: true },
    include: { reviews: { select: { rating: true } } },
    orderBy: [{ createdAt: 'asc' }],
    take: limit,
  });
  return rows.map(mapProductToDTO);
}

export interface ProductQueryFilters {
  category?: string;
  shape?: string;
  material?: string;
  gender?: string;
  q?: string;
  sort?: string;
  inStock?: boolean;
}

export async function queryProducts(filters: ProductQueryFilters = {}): Promise<ProductDTO[]> {
  const where: Record<string, unknown> = {};

  if (filters.category && filters.category !== 'ALL') {
    where.category = filters.category;
  }
  if (filters.shape && filters.shape !== 'ALL') {
    where.frameShape = filters.shape;
  }
  if (filters.material && filters.material !== 'ALL') {
    where.material = filters.material;
  }
  if (filters.gender && filters.gender !== 'ALL') {
    where.gender = filters.gender;
  }
  if (filters.inStock) {
    where.stockCount = { gt: 0 };
  }
  if (filters.q && filters.q.trim()) {
    const term = filters.q.trim();
    where.OR = [
      { name: { contains: term } },
      { brand: { contains: term } },
      { description: { contains: term } },
      { sku: { contains: term } },
    ];
  }

  let orderBy: Record<string, 'asc' | 'desc'>[] = [{ featured: 'desc' }, { createdAt: 'asc' }];
  if (filters.sort === 'price_asc') orderBy = [{ priceInr: 'asc' }];
  else if (filters.sort === 'price_desc') orderBy = [{ priceInr: 'desc' }];
  else if (filters.sort === 'newest') orderBy = [{ createdAt: 'desc' }];

  const rows = await prisma.product.findMany({
    where,
    include: { reviews: { select: { rating: true } } },
    orderBy,
  });
  return rows.map(mapProductToDTO);
}

export async function getProductBySlug(slug: string) {
  const row = await prisma.product.findUnique({
    where: { slug },
    include: {
      reviews: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });
  if (!row) return null;
  return {
    product: mapProductToDTO(row),
    reviews: row.reviews,
  };
}

export async function getLensPackages(): Promise<LensPackageDTO[]> {
  const rows = await prisma.lensPackage.findMany({
    orderBy: { sortOrder: 'asc' },
  });
  return rows.map((lp) => ({
    id: lp.id,
    slug: lp.slug,
    name: lp.name,
    tier: lp.tier,
    indexValue: lp.indexValue,
    priceInr: lp.priceInr,
    warrantyMonths: lp.warrantyMonths,
    coatings: safeParseJson<string[]>(lp.coatingsJson, []),
    description: lp.description,
    recommendedFor: lp.recommendedFor,
  }));
}
