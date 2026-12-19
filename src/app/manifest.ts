import type { MetadataRoute } from 'next';
import { BUSINESS_CONFIG } from '@/config/business';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS_CONFIG.name,
    short_name: BUSINESS_CONFIG.shortName,
    description: `${BUSINESS_CONFIG.name} — ${BUSINESS_CONFIG.category} in Sector-44, Noida.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: '#102A43',
    icons: [
      {
        src: '/brand/logo-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
