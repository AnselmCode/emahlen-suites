# Emahlen Suites

Luxury hotel website and reservation portal for Emahlen Suites, Awka, Anambra State.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` and is available on your local network.

## Scripts

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run TypeScript checks
npm run clean    # Remove the dist/ folder
```

## Admin Portal

The admin console is available at `/admin`. The existing demo login is preserved. To override the demo credentials, create `.env.local` from `.env.example` and set:

```bash
VITE_ADMIN_EMAIL=your-admin-email
VITE_ADMIN_PASSWORD=your-admin-password
```

Admin authentication and reservations are stored in `localStorage`. This is suitable for a front-end demo only; connect a real backend and authentication service before handling live guest or payment data.

## Deployment

The project is configured for Vercel. `vercel.json` rewrites all routes to `index.html` so direct visits to `/rooms`, `/gallery`, `/book`, and `/admin` work after deployment.

```bash
npm run build
```

Deploy the generated `dist/` folder or connect the repository to Vercel.
