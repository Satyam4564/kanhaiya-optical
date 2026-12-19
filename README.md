# KANHAIYA EYE CARE & OPTICAL

Production-ready website for **KANHAIYA EYE CARE & OPTICAL** (Sector-44, Noida, Uttar Pradesh, India).

## Local Development

1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize database (for local SQLite fallback):
   ```bash
   npm run db:setup
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

## Optional Supabase PostgreSQL Setup

1. Create a Supabase project and open the **SQL Editor**.
2. Run the schema in `supabase/schema.sql` to create `public.appointments` with Row Level Security enabled.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `.env` (or Vercel Environment Variables). Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.

## Production Build & QA

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Vercel Deployment & Custom Domain

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`Framework Preset: Next.js`).
3. Configure Environment Variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://kanhaiyaoptical.in`)
   - `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` (if using Supabase)
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`
4. Deploy. Vercel automatically provisions **HTTPS / SSL** for your `.vercel.app` domain and any custom domain you attach under **Project Settings → Domains**.

## Google Search Console & SEO Launch Checklist

1. After attaching your custom domain with HTTPS enabled, open **Google Search Console** and add your domain property.
2. Verify ownership via DNS TXT record.
3. Submit your sitemap URL: `https://<your-domain>/sitemap.xml`.
4. Confirm `https://<your-domain>/robots.txt` is accessible.
5. Update `BUSINESS_CONFIG.shopFrontImage` in `src/config/business.ts` once `public/images/shop-front.jpg` is added, and flip `promotionalOffers.diwaliOffer.active` or `brands[i].verified` only after owner confirmation.
