# Mini Product Listing (Next.js Practical Test)

A small full-stack app: product listing, add form, search + category filter, backed by SQL Server.

**Stack:** Next.js 14 (App Router, JavaScript), Tailwind CSS, Zustand, SQL Server (`mssql`).

## How to run

1. Install dependencies: `npm install`
2. Open `db/schema.sql` in SSMS (or Azure Data Studio) and run it. It creates the `product_listing` database, the `products` table and 12 seed rows.
3. Make sure SQL Server accepts SQL logins (mixed mode) and TCP/IP is enabled.
4. Copy `.env.example` to `.env.local` and fill in `DB_USER` / `DB_PASSWORD` (set `DB_INSTANCE=SQLEXPRESS` for Express).
5. Start the app: `npm run dev` and open http://localhost:3000

## Database used

SQL Server. One table, `products` (`id`, `name`, `category`, `price`, `created_at`), defined in `db/schema.sql`.

## API

- `GET /api/products` returns all products as JSON.
- `POST /api/products` creates a product and returns `201`. It returns `400` with a clear message for a missing name, a missing category, or a negative/non-numeric price.
- `DELETE /api/products/:id` (bonus) deletes a product.

## State

One Zustand store (`lib/useFilterStore.js`) holds the search text and selected category (plus the bonus price sort). The list filters by all of them.

## Features done

Listing with loading and error states, add form (list updates without reload), search, category filter, responsive layout, plus bonus: sort by price and delete.

## AI tools

I used Claude (an AI assistant) to help build this project, and I reviewed the code so I can explain it.

## Unfinished

No automated tests (not required). Favourites list not built.

## What I would improve with more time

- Add pagination or server-side search/filtering for large tables.
- Share validation between the form and the API, and show per-field errors.
- Add an edit-product feature and confirm before delete.
- Add automated tests for the API routes.
- Use migrations (for example a migration tool) instead of a single SQL script.
