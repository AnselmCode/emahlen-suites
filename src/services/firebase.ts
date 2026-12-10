/**
 * Firebase bootstrap (Stage One).
 * Initializes the Firebase app from the six VITE_FIREBASE_* environment
 * variables so Auth, Firestore and Storage are ready to use across the app.
 *
 * These values are the public client config (safe to ship in the bundle).
 * Real security is enforced by Firebase Authentication + Firestore rules.
 */
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

const REQUIRED_KEYS = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
] as const;

const missingKeys = REQUIRED_KEYS.filter((key) => !firebaseConfig[key]);

/** True only when all six VITE_FIREBASE_* values are present. */
export const isFirebaseConfigured = missingKeys.length === 0;

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;
let storage: FirebaseStorage | undefined;

if (isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig as Required<typeof firebaseConfig>);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} else if (import.meta.env.DEV) {
  console.warn(
    `[Firebase] Not configured. Missing: ${missingKeys.join(', ')}. ` +
      'Add the VITE_FIREBASE_* values to .env.local (local) and to Vercel Environment Variables (production).'
  );
}

export { app, auth, db, storage };
