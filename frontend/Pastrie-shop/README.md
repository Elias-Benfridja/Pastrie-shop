# Pastry Shop Frontend

React + TypeScript + Vite, styled with Tailwind v4 via `@tailwindcss/vite`.

## Setup

```
npm install
cp .env.example .env   # point VITE_API_URL at your Express backend if it's not on :3000
npm run dev
```

## Structure

- `src/lib/` — the fetch layer (`api.ts` handles the JWT header and error
  parsing; `cakes.ts`, `orders.ts`, `auth.ts` map 1:1 to your Express routes).
- `src/context/` — `CartContext` (client-only, cleared on submit — there's no
  cart table in the DB) and `AuthContext` (stores the JWT in `localStorage`,
  decodes it client-side just to display the username; the backend is what
  actually verifies it on every protected request).
- `src/components/` — split into `layout`, `catalog`, `cart`, `admin`, `ui`.
- `src/pages/` — one file per route; `pages/admin/` for the protected admin
  screens.

## Decisions made converting the mockups

**Colors:** replaced the terracotta/red accent with a caramel-gold +
sage-green palette (`src/index.css`, the `@theme` block) — same warm cream
background and serif/sans pairing, different accent.

**Added a login page.** The mockups didn't include one, but your backend
requires a JWT for the admin routes, so `/admin/login` exists and
`RequireAuth` redirects there if there's no valid token.

**Cut anything the backend doesn't actually store:**
- No cake photo upload, categories, SKUs, or an in-stock toggle — the
  `cakes` table only has `name`, `price`, `description`. Cards use a plain
  emoji placeholder instead of a fake image.
- No payment method selection, tax line, or gift-wrap option at checkout —
  nothing in `orders`/`order_items` represents any of that.
- No pickup time slots — `orders.pickup_date` is a single `DATE` column, so
  checkout only collects a date.
- No SMS notifications, kitchen capacity banners, or "chef profile" —
  none of that is backend data.
- Admin order list no longer shows fake pagination counts or an "Export
  Manifest" button with nothing behind it.

**Order detail is fetched lazily.** `GET /orders` (the list) doesn't include
items — only `GET /orders/:id` does (via Prisma's `include`). `OrderCard`
fetches the detail endpoint the first time a card is expanded, rather than
joining every order up front.

**Price handling:** Prisma's `Decimal` type serializes to JSON as a string,
so `Cake.price` is typed `string` and every calculation goes through
`Number(cake.price)` — this is called out in `types.ts`.
