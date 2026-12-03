# Union Bakery — Cake E-Commerce Website

An editorial cake e-commerce storefront built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Shadcn UI** for the Antikode Frontend Developer Test.

## Features

- **Home (`/`)**: Editorial hero, hardcoded brand & group-order sections, and a dynamic **Our Signature Cakes** grid displaying 4 cakes fetched from the Natron Storefront API (excluding packaging items).
- **Shop (`/shop`) & Product Detail (`/shop/[slug]`)**: Full cake catalog with `BEST SELLER` / `SEASONAL` badges, prices formatted in thousands of Indonesian Rupiah (`*All prices shown are in thousands of rupiah`), size variant selector, optional cake wording (max 50 chars) & greeting card (max 100 chars) inputs, sticky bottom quantity bar, and automatic disabling of `ADD TO CART` when a variant is out of stock (`availableForSale: false`).
- **Multi-View Slide-Over Cart Sheet**:
  - **Cart List**: View items, remove lines, view subtotal, and proceed to delivery scheduling.
  - **Edit Item**: Update quantity, cake wording, and greeting card message (`POST /update-cart-line`).
  - **Delivery Details**: Select delivery date (`Calendar`), delivery time slot (`11AM - 2PM`, `3PM - 5PM`, `6PM - 8PM`), and `+62` phone number before checkout.
- **Authentication & Auto-Checkout Resume (`/login`, `/register`)**:
  - Guests can browse and manage their cart freely.
  - Clicking **Proceed to Checkout** while unauthenticated persists delivery details in `sessionStorage`, redirects to `/login?redirect=checkout`, and upon login/registration automatically binds the cart (`POST /update-cart-buyer-identity`), completes checkout (`POST /checkout`), clears the cart, and shows a success toast.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript (`strict: true`)
- **Styling & UI**: Tailwind CSS v4 (`@theme` tokens), Shadcn UI (Radix primitives), `sonner`, `lucide-react`
- **State & Data**: TanStack Query v5, Zustand (`sessionStorage` persist for pending checkout), React Hook Form + Zod, `date-fns` + `react-day-picker`
- **BFF Proxy**: Next.js Route Handlers (`src/app/api/*`) storing `accessToken` and `cartId` in `HttpOnly` cookies
- **Testing**: Vitest + Testing Library

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NATRON_API_BASE_URL` | Base URL for the Natron Shopify Storefront API | `https://api-natron.antikode.dev/api` |

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Scripts

```bash
npm run lint       # ESLint check
npx tsc --noEmit   # TypeScript strict check
npm run test       # Run Vitest unit tests
npm run build      # Production build
```

## Architecture & Implementation Notes

- **Feature-Sliced Structure**: Domain modules live in `src/features/{products,cart,checkout,auth}`, while `src/app/` stays a thin routing layer.
- **Cart DTO Normalization (`src/features/cart/api/cart.normalizer.ts`)**: The Natron API returns different response envelopes across cart endpoints (`data`, `data.cart`, and `data.cartLinesUpdate.cart`); all responses are normalized into a single `Cart` model.
- **Rate-Limit Resilience**: Product catalog/detail pages use Next.js server caching (`revalidate: 60`), and `natronFetch` automatically retries once on `429` responses where safe.
- **Security**: Customer `accessToken` is kept in an `HttpOnly` cookie on same-origin `/api/*` Route Handlers and never exposed to `localStorage`.
