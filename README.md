# CRUD App

A Next.js student management app using Prisma and Neon Postgres.

## Local setup

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env`.
3. Set the Neon connection strings in `.env`:
   - `DATABASE_URL`: pooled connection string for app queries.
   - `DATABASE_URL_UNPOOLED`: direct connection string for Prisma migrations.
4. Start the app with `npm run dev`.

Do not commit `.env` or paste its values into public issues or logs.

## GitHub and Vercel

1. Push the repository to GitHub. `.env` and `.neon` are ignored by Git.
2. Import the repository into Vercel as a Next.js project.
3. In Vercel Project Settings > Environment Variables, add `DATABASE_URL` and
   `DATABASE_URL_UNPOOLED` for the environments you intend to deploy. Use the
   pooled Neon URL for `DATABASE_URL` and the direct Neon URL for
   `DATABASE_URL_UNPOOLED`. Keep both values private.
4. Vercel's build command should be `npm run build`. The script generates the
   Prisma client before building Next.js.
5. Before deploying a new database schema migration, run
   `npx prisma migrate deploy` with `DATABASE_URL_UNPOOLED` set to the target
   database. The committed migrations are in `prisma/migrations/`.

The current Neon database has its committed migration applied. Check status with
`npx prisma migrate status`.
