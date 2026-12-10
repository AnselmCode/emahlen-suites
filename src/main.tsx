import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { app, isFirebaseConfigured } from './services/firebase.ts';

if (import.meta.env.DEV) {
  if (isFirebaseConfigured && app) {
    console.info(`[Firebase] Connected to project "${app.options.projectId}".`);
  }
}

createRoot(document.getElementById('root')!).render(<App />);
