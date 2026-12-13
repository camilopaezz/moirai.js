# Moirai.js

<a href="https://moiraijs.vercel.app">

![Frame 111](/banner.png)
</a>

A web and text based implementation of the [moirai](https://hypernexus.itch.io/moirai) game.

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS
- TypeScript
- PostgreSQL via Drizzle ORM (`postgres` driver); Neon in production

## Getting Started

Install dependencies with pnpm:

```bash
pnpm i
```

### Setup database

Any Postgres works. For local development, start the bundled one:

```bash
docker compose up -d
cp .env.example .env     # DATABASE_URL already points at the local container
pnpm db:push             # create the `run` table from src/db/schema.ts
pnpm db:seed             # insert the first run so /play has a story to judge
```

In production set `DATABASE_URL` to the pooled connection string of your
hosted database, then run `db:push` and `db:seed` against it once.

### Start dev server

```bash
pnpm dev
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
