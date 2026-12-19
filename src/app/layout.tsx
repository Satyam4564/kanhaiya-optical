import type { Metadata } from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { CLINIC_INFO } from '@/lib/constants';
import { JsonLd } from '@/components/JsonLd';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: '/brand/logo-icon.svg',
  },
  title: {
    default: 'Kanhaiya Eye Care & Optical | Precision Optometry & Crafted Eyewear',
    template: '%s | Kanhaiya Eye Care & Optical',
  },
  description:
    'KANHAIYA EYE CARE & OPTICAL in Sector-44, Noida. Shop frames with Blue Cut lenses starting at ₹1,500, sunglasses, prescription sunglasses, and contact lenses.',
  keywords: [
    'Kanhaiya Eye Care & Optical',
    'optical store Noida',
    'Sector 44 Noida eyewear',
    'Frame with Blue Cut Lens',
    'prescription sunglasses',
    'contact lenses Noida',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: CLINIC_INFO.name,
    title: 'Kanhaiya Eye Care & Optical | Precision Optometry & Crafted Eyewear',
    description:
      'Comprehensive computerized optometry clinic & luxury optical boutique offering custom digital prescription lenses, handcrafted frames, and 1-year optical warranty.',
    images: [{ url: '/images/hero-eyewear.jpg', width: 1200, height: 675, alt: 'Kanhaiya Eye Care & Optical Collection' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kanhaiya Eye Care & Optical',
    description: 'Precision Optometry & Crafted Eyewear — Book an eye exam or shop frames online.',
    images: ['/images/hero-eyewear.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'Optician',
    name: CLINIC_INFO.name,
    image: `${siteUrl}/images/hero-eyewear.jpg`,
    '@id': siteUrl,
    url: siteUrl,
    telephone: CLINIC_INFO.phone,
    email: CLINIC_INFO.email,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_INFO.address,
      addressLocality: CLINIC_INFO.city,
      addressRegion: CLINIC_INFO.state,
      postalCode: CLINIC_INFO.pincode,
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '21:00',
      },
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: CLINIC_INFO.name,
    url: siteUrl,
  };

  return (
    <html lang="en">
      <body className="font-sans antialiased min-h-screen flex flex-col bg-ivory-100 text-obsidian-900 overflow-x-hidden">
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-emerald-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <CartProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
