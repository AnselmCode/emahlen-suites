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

## Firebase Setup (Stage One)

Stage One initializes the Firebase SDK from six environment variables:

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

Bootstrap code lives in `src/services/firebase.ts` and exports `app`, `auth`, `db`, and `storage`.

1. Put the real values in `.env.local` (local). Do **not** commit it.
2. In the Firebase console, enable **Authentication -> Email/Password**, create **Firestore Database**, and (optionally) **Storage**.
3. Under **Authentication -> Settings -> Authorized domains**, add your Vercel domain.
4. For Vercel, add all six `VITE_FIREBASE_*` variables under **Project Settings -> Environment Variables**, then redeploy.
5. Run `npm run dev` and check the browser console for `[Firebase] Connected to project "..."`.

Firestore Security Rules (starter — adjust for Stage Two):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() { return request.auth != null; }
    match /rooms/{doc}      { allow read: if true; allow write: if isAdmin(); }
    match /settings/{doc}   { allow read: if true; allow write: if isAdmin(); }
    match /reservations/{doc} { allow create: if true; allow read, update, delete: if isAdmin(); }
    match /inquiries/{doc}  { allow create: if true; allow read, update, delete: if isAdmin(); }
  }
}
```

Stage Two will migrate `src/services/adminStore.ts` from `localStorage` to Firebase Auth + Firestore.

## Security Notes

- Production security headers (CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `vercel.json`.
- The admin login and reservation data are stored client-side (`localStorage`) for demo purposes only. Admin sessions expire after 8 hours, but this is **not** real server-side security. Before handling live guest or payment data, connect Firebase Auth / a backend and enforce authorization server-side.
- The Paystack screen is a demo simulation. It must never collect real card details. Integrate the official Paystack checkout (server-side initialization + webhook verification) before accepting payments.
- `VITE_*` environment variables are embedded in the public bundle. Never put secrets in them. Firebase client config keys may be public, but lock down Firestore/Storage security rules.

## SEO

- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`, and `public/.well-known/security.txt` are served from the site root.
- Per-page titles, descriptions, canonical URLs, Open Graph/Twitter tags, and JSON-LD are managed by `src/components/SEO.tsx`.
- Site-wide Hotel + WebSite structured data lives in `index.html`.
- Update the domain in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and set `VITE_SITE_URL` if you use a custom domain.
- Submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools after deployment.
