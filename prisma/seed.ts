import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Kanhaiya Eye Care & Optical database...');

  // Clear existing data in safe dependency order
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.contactInquiry.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.lensPackage.deleteMany();
  await prisma.product.deleteMany();

  // 1. Seed Lens Packages
  const lensPackages = [
    {
      slug: 'zero-power-blue-shield',
      name: 'Zero-Power Digital Blue Shield',
      tier: 'ZERO_POWER',
      indexValue: '1.56',
      priceInr: 790,
      warrantyMonths: 12,
      coatingsJson: JSON.stringify([
        '420nm Blue-Violet Filter',
        'Anti-Reflective (AR)',
        'Scratch-Resistant Hard Coat',
        'UV400 Protection',
      ]),
      description: 'Engineered for screen-heavy professionals and students with zero prescription power.',
      recommendedFor: '8+ hours daily laptop, coding & mobile screen time',
      sortOrder: 1,
    },
    {
      slug: 'essential-anti-glare-156',
      name: 'Essential Anti-Glare Optical 1.56',
      tier: 'ESSENTIAL',
      indexValue: '1.56',
      priceInr: 990,
      warrantyMonths: 12,
      coatingsJson: JSON.stringify([
        'Green-Tint Multi-AR',
        'Hydrophobic Water Repellent',
        'Scratch-Resistant',
        'UV380 Protection',
      ]),
      description: 'Crisp everyday single-vision clarity with anti-glare coating for driving and reading.',
      recommendedFor: 'Mild prescriptions up to ±2.50 SPH',
      sortOrder: 2,
    },
    {
      slug: 'digital-blue-cut-pro-160',
      name: 'Thin Blue-Cut Pro 1.60',
      tier: 'BLUE_SHIELD',
      indexValue: '1.60',
      priceInr: 1890,
      warrantyMonths: 18,
      coatingsJson: JSON.stringify([
        '25% Thinner High-Index 1.60',
        'Dual-Side Blue-Light Attenuation',
        'Oleophobic Smudge Guard',
        'Night-Drive Anti-Glare',
        'UV400',
      ]),
      description: 'Aspheric thinner profile that reduces eye strain under LED office lighting and night headlights.',
      recommendedFor: 'Prescriptions up to ±4.50 SPH & heavy digital use',
      sortOrder: 3,
    },
    {
      slug: 'photochromic-sun-adapt-160',
      name: 'Photochromic Sun-Adapt 1.60',
      tier: 'PHOTOCHROMIC',
      indexValue: '1.60',
      priceInr: 2890,
      warrantyMonths: 24,
      coatingsJson: JSON.stringify([
        'Rapid UV Darkening (Indoor Clear → Outdoor Tint)',
        'Blue-Light Filter',
        'Super-Hydrophobic & Dust Repellent',
        '100% UVA/UVB Block',
      ]),
      description: 'Seamless indoor-to-sunlight adaptive optical lenses with zero compromise on clarity.',
      recommendedFor: 'Commuters, outdoor professionals & light-sensitive eyes',
      sortOrder: 4,
    },
    {
      slug: 'ultra-thin-high-index-167',
      name: 'Ultra-Thin High-Index 1.67 Aspheric',
      tier: 'ESSENTIAL',
      indexValue: '1.67',
      priceInr: 3490,
      warrantyMonths: 24,
      coatingsJson: JSON.stringify([
        '40% Thinner Featherlight Profile',
        'Zero Edge Distortion Aspheric',
        'Diamond-Hard Scratch Armor',
        'Anti-Smudge + UV400',
      ]),
      description: 'Designed for higher powers so your lenses remain sleek, flush inside the rim, and weightless.',
      recommendedFor: 'High prescriptions from ±4.00 to ±8.50 SPH',
      sortOrder: 5,
    },
    {
      slug: 'hd-digital-progressive-160',
      name: 'HD Freeform Digital Progressive',
      tier: 'PROGRESSIVE_HD',
      indexValue: '1.60',
      priceInr: 4990,
      warrantyMonths: 24,
      coatingsJson: JSON.stringify([
        'Wide Corridor Freeform Optics',
        'Seamless Near, Intermediate & Distance Zones',
        'Blue-Cut + Night Anti-Glare',
        '30-Day Adaptation Guarantee',
      ]),
      description: 'Line-free multifocal optics digitally surfaced to your exact pupillary distance for effortless focus.',
      recommendedFor: 'Presbyopia (Reading ADD +1.00 to +3.00)',
      sortOrder: 6,
    },
  ];

  const createdLenses = [];
  for (const lp of lensPackages) {
    createdLenses.push(await prisma.lensPackage.create({ data: lp }));
  }

  // 2. Seed Eyewear & Optical Products
  const products = [
    {
      slug: 'jaipur-heritage-panto-tortoise',
      name: 'Jaipur Heritage Panto',
      brand: 'Kanhaiya Atelier',
      category: 'EYEGLASSES',
      frameShape: 'ROUND',
      material: 'ACETATE',
      gender: 'UNISEX',
      priceInr: 3490,
      compareAtInr: 4290,
      sku: 'KEC-EG-101',
      stockCount: 18,
      frameWidthMm: 136,
      lensWidthMm: 48,
      bridgeWidthMm: 20,
      templeLengthMm: 145,
      fitSize: 'Medium',
      badge: 'BESTSELLER',
      featured: true,
      description:
        'Hand-polished Mazzucchelli dark Havana tortoiseshell acetate paired with 5-barrel brushed titanium rivets and a keyhole bridge built for all-day weight distribution.',
      clinicalNotes:
        'Recommended for round, square, and oval face shapes. Deep lens height supports both single-vision and HD progressive corridors.',
      imageUrl: '/images/frame-panto-tortoise.jpg',
      variantsJson: JSON.stringify([
        { name: 'Dark Havana Tortoise', hex: '#4B2E1E', imageUrl: '/images/frame-panto-tortoise.jpg' },
        { name: 'Warm Amber Crystal', hex: '#B97A3E', imageUrl: '/images/hero-eyewear.jpg' },
        { name: 'Obsidian Matte', hex: '#181D24', imageUrl: '/images/frame-rect-titanium.jpg' },
      ]),
    },
    {
      slug: 'zenith-beta-titanium-rectangle',
      name: 'Zenith Beta-Titanium',
      brand: 'Kanhaiya Precision',
      category: 'EYEGLASSES',
      frameShape: 'RECTANGLE',
      material: 'TITANIUM',
      gender: 'MEN',
      priceInr: 4690,
      compareAtInr: 5500,
      sku: 'KEC-EG-102',
      stockCount: 14,
      frameWidthMm: 142,
      lensWidthMm: 53,
      bridgeWidthMm: 17,
      templeLengthMm: 145,
      fitSize: 'Medium / Wide',
      badge: 'CLINICAL_PICK',
      featured: true,
      description:
        'Featherweight 11-gram Japanese beta-titanium architecture with hypoallergenic silicone nose pads and flexible spring hinges engineered for 12-hour desk comfort.',
      clinicalNotes:
        'Ideal for high prescriptions when paired with 1.60 or 1.67 aspheric lenses. Zero nickel irritation.',
      imageUrl: '/images/frame-rect-titanium.jpg',
      variantsJson: JSON.stringify([
        { name: 'Matte Gunmetal', hex: '#2B323C', imageUrl: '/images/frame-rect-titanium.jpg' },
        { name: 'Brushed Obsidian', hex: '#121820', imageUrl: '/images/frame-rect-titanium.jpg' },
        { name: 'Champagne Gold', hex: '#C28E46', imageUrl: '/images/hero-eyewear.jpg' },
      ]),
    },
    {
      slug: 'marwar-atelier-round-wire',
      name: 'Marwar Atelier Wire',
      brand: 'Kanhaiya Atelier',
      category: 'EYEGLASSES',
      frameShape: 'ROUND',
      material: 'TITANIUM',
      gender: 'UNISEX',
      priceInr: 3990,
      compareAtInr: 4800,
      sku: 'KEC-EG-103',
      stockCount: 12,
      frameWidthMm: 134,
      lensWidthMm: 47,
      bridgeWidthMm: 21,
      templeLengthMm: 142,
      fitSize: 'Narrow / Medium',
      badge: 'NEW_ARRIVAL',
      featured: true,
      description:
        'Minimalist architectural wire silhouette milled from corrosion-proof titanium with engraved temple detailing and balanced acetate ear tips.',
      clinicalNotes:
        'Best suited for mild to moderate powers (±0.25 to ±3.50 SPH). Adjustable saddle nose pads for low or high nasal bridges.',
      imageUrl: '/images/hero-eyewear.jpg',
      variantsJson: JSON.stringify([
        { name: 'Brushed Champagne Gold', hex: '#C59B5F', imageUrl: '/images/hero-eyewear.jpg' },
        { name: 'Antique Pewter', hex: '#555C65', imageUrl: '/images/frame-rect-titanium.jpg' },
      ]),
    },
    {
      slug: 'amber-sol-polarized-wayfarer',
      name: 'Amber Sol Polarized',
      brand: 'Kanhaiya Sun',
      category: 'SUNGLASSES',
      frameShape: 'WAYFARER',
      material: 'ACETATE',
      gender: 'UNISEX',
      priceInr: 4290,
      compareAtInr: 5200,
      sku: 'KEC-SG-201',
      stockCount: 20,
      frameWidthMm: 141,
      lensWidthMm: 52,
      bridgeWidthMm: 19,
      templeLengthMm: 145,
      fitSize: 'Medium / Wide',
      badge: 'BESTSELLER',
      featured: true,
      description:
        'Sculpted warm amber-crystal acetate frames fitted with G-15 bottle-green polarized CR-39 lenses that eliminate 99.9% of harsh highway and water glare.',
      clinicalNotes:
        'Available with custom prescription polarized tinted lenses! Blocks 100% UVA/UVB up to 400nm.',
      imageUrl: '/images/sunglasses-amber.jpg',
      variantsJson: JSON.stringify([
        { name: 'Amber Crystal / G-15 Green', hex: '#C07D3A', imageUrl: '/images/sunglasses-amber.jpg' },
        { name: 'Espresso Tortoise / Brown', hex: '#4B2E1E', imageUrl: '/images/frame-panto-tortoise.jpg' },
      ]),
    },
    {
      slug: 'clarity-hydra-daily-lenses-30pk',
      name: 'Clarity HydraOne Daily (30 Pack)',
      brand: 'Kanhaiya Clinical',
      category: 'CONTACT_LENSES',
      frameShape: 'LENS_PACK',
      material: 'HYDROGEL',
      gender: 'UNISEX',
      priceInr: 1650,
      compareAtInr: 1950,
      sku: 'KEC-CL-301',
      stockCount: 45,
      frameWidthMm: 14,
      lensWidthMm: 14,
      bridgeWidthMm: 8,
      templeLengthMm: 0,
      fitSize: 'BC 8.6mm / DIA 14.2mm',
      badge: 'CLINICAL_PICK',
      featured: true,
      description:
        'High-oxygen transmissibility (Dk/t 130) daily disposable silicone hydrogel lenses with built-in moisture cushion and Class-1 UV blocker.',
      clinicalNotes:
        'Zero solution maintenance required. Ideal for sports, weddings, and sensitive dry-prone eyes. Optometrist fitting recommended.',
      imageUrl: '/images/contact-lenses.jpg',
      variantsJson: JSON.stringify([
        { name: 'Clear Handling Tint (30 Lenses)', hex: '#94D2DC', imageUrl: '/images/contact-lenses.jpg' },
      ]),
    },
    {
      slug: 'clarity-monthly-toric-astigmatism',
      name: 'Clarity BioMonthly Toric (6 Pack)',
      brand: 'Kanhaiya Clinical',
      category: 'CONTACT_LENSES',
      frameShape: 'LENS_PACK',
      material: 'HYDROGEL',
      gender: 'UNISEX',
      priceInr: 2150,
      compareAtInr: 2500,
      sku: 'KEC-CL-302',
      stockCount: 30,
      frameWidthMm: 14,
      lensWidthMm: 14,
      bridgeWidthMm: 8,
      templeLengthMm: 0,
      fitSize: 'BC 8.7mm / DIA 14.5mm',
      badge: null,
      featured: false,
      description:
        'Stabilized prism-ballast toric silicone hydrogel contact lenses engineered specifically for astigmatism (CYL & AXIS) with crisp rotational stability.',
      clinicalNotes:
        'Provides 6 months supply for one eye (or 3 months for same-power pair). Enter CYL & AXIS at checkout.',
      imageUrl: '/images/contact-lenses.jpg',
      variantsJson: JSON.stringify([
        { name: 'Monthly Silicone Hydrogel (6 Pack)', hex: '#6BB8C9', imageUrl: '/images/contact-lenses.jpg' },
      ]),
    },
    {
      slug: 'aria-sculpted-cat-eye-acetate',
      name: 'Aria Sculpted Cat-Eye',
      brand: 'Kanhaiya Atelier',
      category: 'EYEGLASSES',
      frameShape: 'CAT_EYE',
      material: 'ACETATE',
      gender: 'WOMEN',
      priceInr: 3690,
      compareAtInr: 4400,
      sku: 'KEC-EG-104',
      stockCount: 16,
      frameWidthMm: 135,
      lensWidthMm: 50,
      bridgeWidthMm: 17,
      templeLengthMm: 140,
      fitSize: 'Medium',
      badge: 'NEW_ARRIVAL',
      featured: true,
      description:
        'Softly upswept browline in layered champagne-tortoise Italian acetate with gold wire-core temples that lift facial contours effortlessly.',
      clinicalNotes:
        'Flattering on oval, heart, and diamond face shapes. Compatible with Blue-Cut and Photochromic lenses.',
      imageUrl: '/images/frame-panto-tortoise.jpg',
      variantsJson: JSON.stringify([
        { name: 'Havana Champagne', hex: '#7A5438', imageUrl: '/images/frame-panto-tortoise.jpg' },
        { name: 'Warm Sand', hex: '#C28E46', imageUrl: '/images/sunglasses-amber.jpg' },
      ]),
    },
    {
      slug: 'verve-architectural-square',
      name: 'Verve Architectural Square',
      brand: 'Kanhaiya Precision',
      category: 'EYEGLASSES',
      frameShape: 'SQUARE',
      material: 'STAINLESS_STEEL',
      gender: 'UNISEX',
      priceInr: 2890,
      compareAtInr: 3490,
      sku: 'KEC-EG-105',
      stockCount: 22,
      frameWidthMm: 140,
      lensWidthMm: 51,
      bridgeWidthMm: 18,
      templeLengthMm: 144,
      fitSize: 'Medium',
      badge: null,
      featured: false,
      description:
        'Clean geometric square silhouette crafted in surgical-grade German stainless steel with screwless hinge tension and matte PVD finish.',
      clinicalNotes:
        'Excellent everyday frame for corporate professionals; balances round and oval face structures.',
      imageUrl: '/images/frame-rect-titanium.jpg',
      variantsJson: JSON.stringify([
        { name: 'Graphite Slate', hex: '#374151', imageUrl: '/images/frame-rect-titanium.jpg' },
        { name: 'Emerald Charcoal', hex: '#0D5C53', imageUrl: '/images/frame-rect-titanium.jpg' },
      ]),
    },
    {
      slug: 'meridian-navigator-sunglasses',
      name: 'Meridian Polarized Navigator',
      brand: 'Kanhaiya Sun',
      category: 'SUNGLASSES',
      frameShape: 'AVIATOR',
      material: 'TITANIUM',
      gender: 'MEN',
      priceInr: 4890,
      compareAtInr: 5900,
      sku: 'KEC-SG-202',
      stockCount: 11,
      frameWidthMm: 144,
      lensWidthMm: 55,
      bridgeWidthMm: 16,
      templeLengthMm: 145,
      fitSize: 'Wide',
      badge: 'LIMITED',
      featured: false,
      description:
        'Double-bridge titanium navigator sunglasses with backside anti-reflective polarized optics engineered for glare-free desert and highway driving.',
      clinicalNotes:
        'Backside AR coating prevents sun reflections bouncing off the inner lens surface into your eye.',
      imageUrl: '/images/sunglasses-amber.jpg',
      variantsJson: JSON.stringify([
        { name: 'Amber Gold / Green Polarized', hex: '#B97A3E', imageUrl: '/images/sunglasses-amber.jpg' },
        { name: 'Gunmetal / Slate Polarized', hex: '#2B323C', imageUrl: '/images/frame-rect-titanium.jpg' },
      ]),
    },
    {
      slug: 'junior-flex-tr90-school-frame',
      name: 'JuniorFlex 180° Kids Frame',
      brand: 'Kanhaiya Kids',
      category: 'KIDS_EYEWEAR',
      frameShape: 'ROUND',
      material: 'TR90',
      gender: 'KIDS',
      priceInr: 1990,
      compareAtInr: 2490,
      sku: 'KEC-KD-401',
      stockCount: 25,
      frameWidthMm: 124,
      lensWidthMm: 44,
      bridgeWidthMm: 16,
      templeLengthMm: 130,
      fitSize: 'Kids (Ages 6–12)',
      badge: 'CLINICAL_PICK',
      featured: true,
      description:
        'Unbreakable Swiss TR90 memory-polymer frame with 180-degree bendable hinges, soft wrap-around ear locks, and impact-resistant polycarbonate lens readiness.',
      clinicalNotes:
        'Recommended by pediatric optometrists for myopia control lenses and active schoolwear.',
      imageUrl: '/images/frame-panto-tortoise.jpg',
      variantsJson: JSON.stringify([
        { name: 'Classic Tortoise Flex', hex: '#5C3A21', imageUrl: '/images/frame-panto-tortoise.jpg' },
        { name: 'Midnight Navy Flex', hex: '#1E293B', imageUrl: '/images/frame-rect-titanium.jpg' },
      ]),
    },
    {
      slug: 'kiddo-active-square-tr90',
      name: 'Kiddo Active Square TR90',
      brand: 'Kanhaiya Kids',
      category: 'KIDS_EYEWEAR',
      frameShape: 'SQUARE',
      material: 'TR90',
      gender: 'KIDS',
      priceInr: 1850,
      compareAtInr: 2200,
      sku: 'KEC-KD-402',
      stockCount: 19,
      frameWidthMm: 126,
      lensWidthMm: 45,
      bridgeWidthMm: 15,
      templeLengthMm: 132,
      fitSize: 'Kids (Ages 8–14)',
      badge: null,
      featured: false,
      description:
        'Featherlight 9-gram hypoallergenic frame with recessed nasal bridge support designed for growing bridges and extended classroom study.',
      clinicalNotes:
        'Pairs seamlessly with Zero-Power Blue Shield or Essential Anti-Glare shatterproof lenses.',
      imageUrl: '/images/frame-rect-titanium.jpg',
      variantsJson: JSON.stringify([
        { name: 'Slate Graphite', hex: '#334155', imageUrl: '/images/frame-rect-titanium.jpg' },
      ]),
    },
    {
      slug: 'optical-care-microfiber-mist-kit',
      name: 'Anti-Fog Lens Mist & Microfiber Kit',
      brand: 'Kanhaiya Care',
      category: 'ACCESSORIES',
      frameShape: 'LENS_PACK',
      material: 'MICROFIBER',
      gender: 'UNISEX',
      priceInr: 490,
      compareAtInr: 650,
      sku: 'KEC-AC-501',
      stockCount: 60,
      frameWidthMm: 120,
      lensWidthMm: 0,
      bridgeWidthMm: 0,
      templeLengthMm: 0,
      fitSize: 'Universal Kit',
      badge: null,
      featured: false,
      description:
        'Alcohol-free, AR-coating-safe optical lens cleanser (60ml) paired with two high-density Japanese woven microfiber cloths and a pocket screwdriver.',
      clinicalNotes:
        'Safe for anti-reflective, blue-cut, photochromic, and polarized coatings—never strips hydrophobic layers.',
      imageUrl: '/images/contact-lenses.jpg',
      variantsJson: JSON.stringify([
        { name: 'Complete Care Kit', hex: '#0D5C53', imageUrl: '/images/contact-lenses.jpg' },
      ]),
    },
  ];

  const createdProducts = [];
  for (const prod of products) {
    createdProducts.push(await prisma.product.create({ data: prod }));
  }

  // 3. Seed Verified Reviews
  const reviews = [
    {
      productId: createdProducts[0].id,
      authorName: 'Ananya Sharma',
      rating: 5,
      title: 'Zero bridge pressure even after 10 hours',
      comment:
        'Dr. Raghav checked my astigmatism axis carefully during my eye test and suggested the 1.60 Blue-Cut Pro in Jaipur Heritage Panto. Crystal clear vision and feels weightless.',
      verified: true,
    },
    {
      productId: createdProducts[0].id,
      authorName: 'Vikramaditya Mehta',
      rating: 5,
      title: 'Authentic Italian acetate craftsmanship',
      comment:
        'The tortoise grain looks far richer in person than online. Love the 1-year coating warranty and complimentary ultrasonic cleaning whenever I visit MI Road.',
      verified: true,
    },
    {
      productId: createdProducts[1].id,
      authorName: 'Siddharth Kulkarni',
      rating: 5,
      title: 'Best titanium frame for high -5.50 power',
      comment:
        'Paired Zenith Beta-Titanium with the 1.67 Ultra-Thin lenses. Edges barely protrude and the spring hinges never pinch.',
      verified: true,
    },
    {
      productId: createdProducts[3].id,
      authorName: 'Priya Rathore',
      rating: 5,
      title: 'No glare on highway drives',
      comment:
        'Ordered Amber Sol with prescription polarized lenses. Huge difference during late afternoon sun.',
      verified: true,
    },
    {
      productId: createdProducts[9].id,
      authorName: 'Neha Agarwal',
      rating: 5,
      title: 'Survived rough school playground use!',
      comment:
        'My 8-year-old son already dropped his glasses twice without a scratch. The pediatric optometry check was super patient and thorough.',
      verified: true,
    },
  ];

  for (const rev of reviews) {
    await prisma.review.create({ data: rev });
  }

  // 4. Seed Sample Appointments (future dates dynamically relative to today)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  await prisma.appointment.createMany({
    data: [
      {
        bookingCode: 'KEC-2409A1',
        patientName: 'Aarav Singhania',
        phone: '9829011223',
        email: 'aarav.s@example.com',
        age: 34,
        serviceType: 'COMPREHENSIVE_EYE_EXAM',
        preferredDate: tomorrowStr,
        timeSlot: '11:15 AM',
        notes: 'Experiencing mild evening screen fatigue.',
        status: 'CONFIRMED',
      },
      {
        bookingCode: 'KEC-2409B2',
        patientName: 'Meera Joshi',
        phone: '9828144556',
        email: 'meera.j@example.com',
        age: 26,
        serviceType: 'CONTACT_LENS_FITTING',
        preferredDate: tomorrowStr,
        timeSlot: '04:00 PM',
        notes: 'First-time daily contact lens trial.',
        status: 'CONFIRMED',
      },
    ],
  });

  // 5. Seed Sample Order for Tracking Demo
  const sampleOrder = await prisma.order.create({
    data: {
      orderNumber: 'ORD-8472K9',
      customerName: 'Rohan Malhotra',
      phone: '9829077889',
      email: 'rohan.malhotra@example.com',
      addressLine: '42 Civil Lines, Near Raj Bhawan',
      city: 'Jaipur',
      state: 'Rajasthan',
      pincode: '302006',
      deliveryMethod: 'HOME_DELIVERY',
      paymentMethod: 'UPI_ON_DELIVERY',
      paymentStatus: 'PAID',
      orderStatus: 'LENS_LAB',
      subtotalInr: 3490,
      lensTotalInr: 1890,
      discountInr: 538,
      shippingInr: 0,
      totalInr: 4842,
      promoCode: 'KANHAIYA10',
      notes: 'Please call before dispatch.',
      items: {
        create: [
          {
            productId: createdProducts[0].id,
            productName: createdProducts[0].name,
            variantColor: 'Dark Havana Tortoise',
            quantity: 1,
            unitPriceInr: 3490,
            lensPackageId: createdLenses[2].id,
            lensPackageName: createdLenses[2].name,
            lensPriceInr: 1890,
            visionType: 'SINGLE_VISION',
            prescriptionJson: JSON.stringify({
              mode: 'MANUAL',
              pd: '63',
              od: { sph: '-1.75', cyl: '-0.50', axis: '90', add: '' },
              os: { sph: '-1.50', cyl: '-0.25', axis: '85', add: '' },
            }),
          },
        ],
      },
    },
  });

  console.log(`Seeded ${createdProducts.length} products, ${createdLenses.length} lens packages, sample order ${sampleOrder.orderNumber}.`);
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
