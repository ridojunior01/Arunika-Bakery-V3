# Rona Draad

## Local development
1. `npm install`
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`, `ADMIN_PASSWORD`, and `ADMIN_TOKEN`.
3. Run `npm run dev` for the frontend.

The `/api` endpoints are Vercel serverless functions and run when deployed to Vercel. For local full-stack development, use Vercel CLI (`vercel dev`) so the API routes are available.

## Neon and admin
Create a Neon PostgreSQL database and set its pooled or direct connection string as `DATABASE_URL` in the Vercel project environment. Do not expose it with a `VITE_` prefix. The API creates the `orders` table automatically; `db/schema.sql` is also provided.

The admin page at `/admin` has **one password field only**. Configure `ADMIN_PASSWORD` for the website password and a separate long random `ADMIN_TOKEN` on the server. Successful password entry returns the token to the browser session; protected API requests send it as a Bearer token. Never put either value in frontend environment variables or commit `.env` files.

Deploy the project to Vercel with the three server-side environment variables set for Production (and Preview if needed). The admin API is protected by `ADMIN_TOKEN`; public order creation and status lookup remain available to the storefront.
