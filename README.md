# PM Painting Website

High-converting, Local-SEO & GEO-optimized website for **PM Painting** (`https://pmpainting.com.au`), servicing Sydney Metro to the Central Coast, NSW.

## Tech Stack
- **Framework:** Next.js 15 (App Router, SSG + Server Actions)
- **UI:** React 19, TypeScript, Tailwind CSS 3.4, Lucide Icons
- **Images:** Sharp pre-optimized WebP/AVIF pipeline + Next.js Image Optimization
- **Database:** SQLite (`better-sqlite3`) preserving leads across restarts (`CREATE TABLE IF NOT EXISTS`)

## Quick Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional — regenerate optimized WebP/AVIF assets & before/after split:
   ```bash
   npm run optimize-images
   ```
3. Configure `.env.local` (see `.env.example`) to enable `/admin`:
   ```env
   ADMIN_USERNAME=your-admin-user
   ADMIN_PASSWORD=your-strong-password
   ADMIN_SESSION_SECRET=random-string-at-least-32-characters
   ```
4. Run locally:
   ```bash
   npm run dev
   ```
5. Build & start for production (e.g. Render Web Service):
   ```bash
   npm run build
   npm start
   ```

## Before Going Live — Editable Business Config
Update these single-source files when real details are ready:
- **`lib/business.ts`**: Add your NSW Fair Trading Contractor Licence number (`nswLicenceNumber`), ABN, social links, or adjust credential badges.
- **`lib/reviews.ts`**: Replace the sample preview reviews with real reviews from your Google Business Profile (`https://share.google/ZW7Sw6fBXLcR2zc4a`), then flip `hasVerifiedReviews: true` to emit `aggregateRating` JSON-LD schema.
- **`public/images/optimized/`**: Replace the showcase visuals (`exterior-north-shore`, `roof-restoration`, `timber-deck`) with real job photographs whenever available, and remove `isVisualConcept: true` in `lib/gallery.ts`.

## Key SEO & GEO Endpoints
- `/sitemap.xml` — Dynamic sitemap covering core, service, area & guide pages
- `/robots.txt` — Allows search & AI crawlers; disallows `/admin`
- `/llms.txt` — Structured factual entity summary for AI crawlers
- `/services/*` — 5 dedicated service pages (`301` redirects from legacy slugs)
- `/areas/*` — 8 unique NSW regional landing pages
