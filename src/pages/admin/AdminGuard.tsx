import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../services/firebase.js';

type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

export const AdminGuard: React.FC = () => {
  const location = useLocation();
  const [status, setStatus] = useState<AuthStatus>(() => {
    if (!auth) return 'anonymous';
    return auth.currentUser ? 'authenticated' : 'loading';
  });

  useEffect(() => {
    if (!auth) {
      setStatus('anonymous');
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setStatus(user ? 'authenticated' : 'anonymous');
    });

    return unsubscribe;
  }, []);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#02131A] flex items-center justify-center">
        <span className="text-sm text-[#D4AF37] tracking-widest uppercase">Checking access…</span>
      </div>
    );
  }

  if (status === 'anonymous') {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};
