import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from './JsonLd';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      ...items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: item.label,
        ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
      })),
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-charcoal-500">
        <Link href="/" className="hover:text-optical-600 transition-colors">
          Home
        </Link>
        {items.map((item) => (
          <React.Fragment key={item.label}>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            {item.href ? (
              <Link href={item.href} className="hover:text-optical-600 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-navy-900 truncate">{item.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>
    </>
  );
}
