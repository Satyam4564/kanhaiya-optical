import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Eye,
  Glasses,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Tag,
} from 'lucide-react';
import { BUSINESS_CONFIG, getVerifiedBrands } from '@/config/business';

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Kanhaiya Eye Care & Optical, I would like to enquire about eyewear and services.'
  )}`;
  const verifiedBrands = getVerifiedBrands();

  return (
    <div className="bg-surface-100 text-charcoal-900">
      {/* SECTION 2: HERO */}
      <section className="border-b border-surface-300 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-optical-50 border border-optical-600/20 px-3.5 py-1.5 text-xs font-semibold text-optical-700">
              <MapPin className="h-3.5 w-3.5" />
              Sector-44, Noida · Open Daily {BUSINESS_CONFIG.hoursDisplay}
            </span>

            <h1 className="font-serif text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl leading-[1.08]">
              See Better. <span className="text-optical-600">Live Better.</span>
            </h1>

            <p className="max-w-xl text-base text-charcoal-600 sm:text-lg leading-relaxed">
              Explore eyewear solutions and optical services at Kanhaiya Eye Care &amp; Optical,
              Sector 44, Noida.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${BUSINESS_CONFIG.primaryPhone}`}
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-soft hover:bg-optical-600 transition-colors"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-optical-600 px-6 py-3.5 text-sm font-semibold text-white shadow-soft hover:bg-optical-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy-900 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 hover:bg-surface-100 transition-colors"
              >
                <MapPin className="h-4 w-4 text-optical-600" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            {BUSINESS_CONFIG.shopFrontImage ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-surface-300 shadow-elevated bg-surface-100">
                <Image
                  src={BUSINESS_CONFIG.shopFrontImage}
                  alt={`${BUSINESS_CONFIG.name} shop front in Sector-44, Noida`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-surface-300 shadow-elevated bg-surface-100">
                <Image
                  src="/images/hero-eyewear.jpg"
                  alt="Illustrative optical eyewear display"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-navy-950/80 px-4 py-2.5 text-xs text-surface-100 backdrop-blur-sm">
                  Illustrative eyewear visual · Actual shop front photo pending upload
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT US */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-surface-300 bg-white p-8 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-optical-600">About Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              {BUSINESS_CONFIG.name}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
              Located at {BUSINESS_CONFIG.address}, {BUSINESS_CONFIG.name} is an optical store and
              eyewear shop serving Sector-44, Noida and nearby neighborhoods. We help visitors find
              everyday frames, blue-cut lenses, sunglasses, prescription sunglasses, and contact
              lenses.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-optical-600 hover:underline"
            >
              Read More About Our Store <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-2xl border border-surface-300 bg-surface-100">
            <Image
              src="/images/blue-cut-lens.jpg"
              alt="Illustrative eyeglasses with blue-cut lens"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SERVICES */}
      <section className="border-y border-surface-300 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-optical-600">
                Our Services
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Optical Store Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-optical-600 hover:underline"
            >
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Frame Selection',
                desc: 'In-store assistance choosing comfortable frames for daily wear.',
                icon: Glasses,
                href: '/lenses-and-frames',
              },
              {
                title: 'Blue Cut Lenses',
                desc: 'Frames with Blue Cut lenses available starting at ₹1,500.',
                icon: ShieldCheck,
                href: '/offers',
              },
              {
                title: 'Lens Fitting & Adjustments',
                desc: 'Custom lens fitting and spectacle alignment support.',
                icon: Sparkles,
                href: '/services',
              },
              {
                title: 'Eye Testing',
                desc: 'Details pending confirmation. Contact the store for current availability.',
                icon: Eye,
                href: '/eye-testing',
              },
            ].map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.title}
                  href={svc.href}
                  className="rounded-2xl border border-surface-300 bg-surface-100 p-6 hover:border-optical-600 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex rounded-xl bg-white p-2.5 text-optical-600 border border-surface-300 mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-navy-900">{svc.title}</h3>
                    <p className="mt-2 text-sm text-charcoal-600">{svc.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-optical-600">
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: LENSES AND FRAMES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-optical-600">
              Lenses &amp; Frames
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              Eyewear Categories
            </h2>
          </div>
          <Link
            href="/lenses-and-frames"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-optical-600 hover:underline"
          >
            Explore Categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Frame with Blue Cut Lens',
              image: '/images/blue-cut-lens.jpg',
              tag: '₹1,500',
            },
            {
              title: 'Contact Lenses',
              image: '/images/contact-lenses.jpg',
              tag: 'In-Store',
            },
            {
              title: 'Sunglasses',
              image: '/images/sunglasses-amber.jpg',
              tag: 'In-Store',
            },
            {
              title: 'Prescription Sunglasses',
              image: '/images/frame-rect-titanium.jpg',
              tag: 'Custom Power',
            },
          ].map((cat) => (
            <Link
              key={cat.title}
              href="/lenses-and-frames"
              className="group overflow-hidden rounded-2xl border border-surface-300 bg-white shadow-card hover:shadow-soft transition-all"
            >
              <div className="relative aspect-[4/3] w-full bg-surface-100">
                <Image
                  src={cat.image}
                  alt={`Illustrative ${cat.title} photograph`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-navy-900 px-2.5 py-1 text-[11px] font-bold text-white">
                  {cat.tag}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold text-navy-900 group-hover:text-optical-600">
                  {cat.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {verifiedBrands.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-charcoal-600">
            <span className="font-semibold text-navy-900">Verified Brands:</span>
            {verifiedBrands.map((b) => (
              <span
                key={b.name}
                className="rounded-full border border-surface-300 bg-white px-3 py-1 font-medium"
              >
                {b.name}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 6: SPECIAL OFFERS */}
      <section className="border-y border-surface-300 bg-navy-900 text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 border border-gold-400/40 px-3 py-1 text-xs font-bold text-gold-400">
              <Tag className="h-3.5 w-3.5" /> Store Offer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              {BUSINESS_CONFIG.featuredOffer.productName} — ₹
              {BUSINESS_CONFIG.featuredOffer.priceInr.toLocaleString('en-IN')}
            </h2>
            <p className="text-sm text-surface-300">
              Visit our Sector-44, Noida store or message us on WhatsApp for frame options.
            </p>
          </div>
          <Link
            href="/offers"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-navy-950 hover:bg-gold-400 transition-colors shrink-0 self-start lg:self-auto"
          >
            View Offers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-optical-600">
            Why Choose Us
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-navy-900">
            Convenient Neighborhood Eyewear Care
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Sector-44, Noida Location',
              desc: 'Accessible neighborhood store at Shop No. 1, Chhalera, Gali No. 3.',
              icon: MapPin,
            },
            {
              title: 'Open Daily 10 AM – 9 PM',
              desc: 'Consistent daily hours for walk-ins, fittings, and pickups.',
              icon: Clock,
            },
            {
              title: 'Transparent ₹1,500 Option',
              desc: 'Clear pricing on Frame with Blue Cut Lens packages.',
              icon: Sun,
            },
            {
              title: 'Direct Phone & WhatsApp',
              desc: `Reach us directly on ${BUSINESS_CONFIG.primaryPhone} or ${BUSINESS_CONFIG.secondaryPhone}.`,
              icon: Phone,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-surface-300 bg-white p-6 shadow-card space-y-2"
              >
                <Icon className="h-5 w-5 text-optical-600" />
                <h3 className="font-serif text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="text-sm text-charcoal-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: CUSTOMER TESTIMONIALS */}
      <section className="border-t border-surface-300 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-optical-600">
            Customer Feedback
          </p>
          <h2 className="font-serif text-3xl font-bold text-navy-900">
            Verified Customer Reviews
          </h2>
          <p className="text-sm text-charcoal-600 max-w-xl mx-auto">
            We publish only genuine customer feedback shared with permission. Visited our Sector-44,
            Noida store recently? Share your experience via our contact page.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-navy-900 px-5 py-2.5 text-xs font-semibold text-navy-900 hover:bg-surface-100 transition-colors"
          >
            Share Feedback <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* SECTION 9: SHOP LOCATION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-surface-300 bg-white p-8 sm:p-10 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-optical-600">
              Visit Our Store
            </p>
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              {BUSINESS_CONFIG.name}
            </h2>
            <p className="text-sm text-charcoal-700 flex items-start gap-2">
              <MapPin className="h-4 w-4 text-optical-600 shrink-0 mt-0.5" />
              <span>{BUSINESS_CONFIG.address}</span>
            </p>
            <p className="text-sm text-charcoal-700 flex items-center gap-2">
              <Clock className="h-4 w-4 text-optical-600 shrink-0" />
              <span>Daily: {BUSINESS_CONFIG.hoursDisplay}</span>
            </p>
            <p className="text-sm text-charcoal-700 flex items-center gap-2">
              <Phone className="h-4 w-4 text-optical-600 shrink-0" />
              <span>
                <a href={`tel:${BUSINESS_CONFIG.primaryPhone}`} className="font-semibold hover:underline">
                  {BUSINESS_CONFIG.primaryPhone}
                </a>{' '}
                /{' '}
                <a href={`tel:${BUSINESS_CONFIG.secondaryPhone}`} className="font-semibold hover:underline">
                  {BUSINESS_CONFIG.secondaryPhone}
                </a>
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-optical-600 transition-colors"
            >
              <MapPin className="h-4 w-4 text-gold-400" />
              Get Directions
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-navy-900 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-navy-900 hover:bg-surface-100 transition-colors"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
