import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { app, isFirebaseConfigured } from './services/firebase.ts';
import { startAuthWatcher, startPublicSync } from './services/firebaseSync.ts';

if (import.meta.env.DEV) {
  if (isFirebaseConfigured && app) {
    console.info(`[Firebase] Connected to project "${app.options.projectId}".`);
  }
}

// Keep the public site and admin console in sync with Firestore.
try {
  startPublicSync();
  startAuthWatcher();
} catch (error) {
  console.warn('[Firebase] Sync could not start:', error);
}

createRoot(document.getElementById('root')!).render(<App />);
