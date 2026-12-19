import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { getLensPackages, getProductBySlug } from '@/lib/catalog';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { JsonLd } from '@/components/JsonLd';
import { CLINIC_INFO } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProductBySlug(slug);
  if (!result) {
    return { title: 'Eyewear Not Found' };
  }
  const { product } = result;
  return {
    title: `${product.name} (${product.brand})`,
    description: product.description,
    openGraph: {
      title: `${product.name} | ${CLINIC_INFO.name}`,
      description: product.description,
      images: [{ url: product.imageUrl }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [result, lensPackages] = await Promise.all([
    getProductBySlug(slug),
    getLensPackages(),
  ]);

  if (!result) {
    notFound();
  }

  const { product, reviews } = result;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: `${siteUrl}${product.imageUrl}`,
    description: product.description,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    offers: {
      '@type': 'Offer',
      url: `${siteUrl}/shop/${product.slug}`,
      priceCurrency: 'INR',
      price: product.priceInr,
      availability:
        product.stockCount > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={productJsonLd} />
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-obsidian-500">
        <Link href="/" className="hover:text-emerald-800">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-emerald-800">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-obsidian-900 font-medium truncate">{product.name}</span>
      </nav>

      <ProductDetailClient
        product={product}
        lensPackages={lensPackages}
        initialReviews={reviews.map((r) => ({
          id: r.id,
          authorName: r.authorName,
          rating: r.rating,
          title: r.title,
          comment: r.comment,
          verified: r.verified,
          createdAt: r.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
