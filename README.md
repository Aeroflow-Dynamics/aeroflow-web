# AEROFLOW

Move through everything.

Marketing site for AEROFLOW — technical apparel designed for movement, from training to everything after. Includes a client-side product catalog and cart.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Deployed on Vercel

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # production build
npm run preview   # preview the build locally
```

`npm run typecheck` runs TypeScript with no emit.

Deployment is handled by Vercel: pushes to `main` deploy to production, and pull requests get preview URLs.
