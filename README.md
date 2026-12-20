# MargeCV (margecv.com)

> Turn generic documents into branded, print-ready vector PDFs in under two minutes.

**MargeCV** is a privacy-first web tool designed for independent coaches, consultants, and freelancers. Drag & drop your logo, watch your brand color auto-extract with WCAG contrast verification, preview changes live, and download a ready-to-print vector PDF with zero friction: no account, no signup, and no paywall.

---

## ✨ Features 

- **Zero Friction**: 100% free core experience. No signup, no login, no paywall to create and download unlimited PDFs.
- **Privacy by Design**: All logo uploads, color extractions, and PDF compilations execute 100% in your browser. Nothing is ever uploaded to a server.
- **True Vector PDF Generation**: Powered by `@react-pdf/renderer` with selectable text, embedded Unicode fonts, and pure vector SVG QR codes. Super sharp at any zoom level, typically 50–70 KB (far under 1 MB).
- **Auto Color Extraction & WCAG Contrast**: Detects dominant brand hues from SVG, PNG, and JPG files and automatically checks or optimizes contrast against white paper (minimum 4.5:1 ratio).
- **12 Print-Ready Templates** (A4 & US Letter, "Minimal" and "Complete" design styles):
  - *Personal*: 30-Day Habit Tracker, 90-Day Goal Planner, Weekly Planner, Monthly Calendar, Daily Priorities, Meal Planner, Budget Tracker, Checklist.
  - *Business*: Quote, Invoice, Price List, Client Tracker.
- **Vector QR Code Engine**: Embeds custom booking links (e.g. Calendly, client portal) with high error correction and quiet zones.
- **Multilingual Support (6 Languages)**: English, French, Spanish, German, Portuguese, and Italian with independent language selection for UI and Document content, locale-prefixed routes (`/en`, `/fr`, etc.), and complete `hreflang` tags.
- **Pro White-Label Security**: Optional Stripe Checkout subscription ($9/mo) with server-side HMAC token verification that removes the MargeCV watermark. Free flow remains 100% account-free.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 20.19+ (22 LTS recommended)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Marlodevfs/margecv.git
cd margecv

# Install dependencies
npm install

# Setup environment variables (optional for local dev)
cp .env.example .env

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building & Testing

```bash
# Type-check TypeScript
npm run typecheck

# Build for production (SSG + SSR)
npm run build

# Start production server
npm run start

# Run comprehensive automated test suite (Vector PDF, QR, Translations)
# (requires Python 3 + pdfplumber for the quality audit: pip install pdfplumber)
npm test
```

---

## 🌐 Deployment to Cloudflare Workers

MargeCV runs on **Cloudflare Workers** through [vinext](https://github.com/cloudflare/vinext). Every push to `main` is built and deployed by Workers Builds:

1. Push your repository to GitHub (`https://github.com/Marlodevfs/margecv`).
2. In Cloudflare, go to **Workers & Pages > margecv > Settings > Builds** and connect the repo (branch `main`).
   - Build command: `npm run build:vinext`
   - Deploy command: `npm run deploy:vinext`
3. Attach `margecv.com` as a **Custom Domain** of the Worker. `www.margecv.com`, `margecv.fr` and `logoloom.app` redirect to it (Redirect Rules).
4. Set optional environment variables (Worker **Variables and Secrets**):
   - `STRIPE_SECRET_KEY`: Your live Stripe secret key (`sk_live_...`).
   - `STRIPE_WEBHOOK_SECRET`: Your Stripe webhook signing secret (`whsec_...`).
   - `STRIPE_PRICE_ID_MONTHLY`: Price ID for Pro ($9/mo).
   - `PRO_SIGNING_SECRET`: Random secret used to sign Pro tokens (`openssl rand -base64 32`). Required in production if Stripe is not configured.
   - `NEXT_PUBLIC_APP_URL`: `https://margecv.com`
   - `CRON_SECRET`: Random secret protecting `/api/indexnow`.
5. Weekly IndexNow ping: add the same `CRON_SECRET` as a Worker secret and as a GitHub Actions secret (`.github/workflows/indexnow.yml`).

---

## 🛡️ Architecture & Security

- **Server-Side Rendering & SSG**: Pre-rendered landing page copy, JSON-LD (`WebApplication` and `FAQPage`), and dynamic 1200x630 OpenGraph cards.
- **Pure Vector PDF Engine**: Client-side compiled vector documents using `@react-pdf/renderer` with embedded Roboto fonts.
- **Zero Server Uploads**: Logos and client information never leave client memory.
- **HMAC Cryptographic Subscription Verification**: Server-side verification for Pro status without forcing free users to create accounts.

---

## 📄 License

MIT License. Designed with craft, clarity, and speed.
