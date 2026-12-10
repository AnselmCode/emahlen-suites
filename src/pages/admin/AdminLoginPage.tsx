import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, KeyRound, Lock, Mail } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { loginAdmin } from '../../services/adminStore.js';
import { auth } from '../../services/firebase.js';
import { siteConfig } from '../../data/mockData.js';
import { AdminFooter } from '../../components/AdminFooter.js';
import { SafeImage } from '../../components/SafeImage.js';
import { SEO } from '../../components/SEO.js';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo =
    (location.state as { from?: string } | null)?.from || '/admin/dashboard';

  const [isAuthed, setIsAuthed] = useState<boolean>(() => Boolean(auth?.currentUser));

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (user) => setIsAuthed(Boolean(user)));
  }, []);

  if (isAuthed) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsSubmitting(true);

    const success = await loginAdmin(emailInput, passwordInput);
    if (success) {
      navigate(redirectTo, { replace: true });
      return;
    }

    setIsSubmitting(false);
    setLoginError('Invalid credentials. Check email and password.');
  };

  return (
    <div className="min-h-screen bg-[#02131A] flex flex-col justify-between">
      <SEO title="Control Panel" description="Emahlen Suites authorized access." noindex />
      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md bg-[#04202B] border-2 border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative text-[#F5F1E6]">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-20 h-20 rounded-full border-2 border-[#D4AF37] bg-black overflow-hidden mb-3 shadow-lg shadow-[#D4AF37]/20">
              <SafeImage
                src={siteConfig.logoUrl}
                alt="Emahlen Suites"
                width="80"
                height="80"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#F5F1E6] tracking-wide">
              Emahlen Suites
            </h1>
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium mt-1">
              Authorized Access Only
            </p>
          </div>

          {loginError && (
            <div className="mb-4 bg-red-900/40 border border-red-500/60 text-red-200 text-xs px-3.5 py-2.5 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Email"
                  autoComplete="username"
                  required
                  className="w-full bg-[#02131A] border border-[#50411E] rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-[#02131A] border border-[#50411E] rounded-lg pl-10 pr-12 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-11 min-h-11 flex items-center justify-center text-[#F5F1E6]/60 hover:text-[#D4AF37]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-gold-shine w-full bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] disabled:opacity-70 disabled:cursor-wait text-[#02131A] font-semibold text-sm py-3 rounded-lg shadow-lg shadow-[#D4AF37]/25 flex items-center justify-center gap-2 cursor-pointer transition-all mt-2"
            >
              <Lock className="w-4 h-4 text-[#02131A]" />
              <span>{isSubmitting ? 'Signing In…' : 'Sign In to Control Console'}</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#50411E]/60 text-center">
            <Link
              to="/"
              className="text-xs text-[#F5F1E6]/70 hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5 min-h-11 px-2"
            >
              <span>← Return to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
      <AdminFooter showLogout={false} />
    </div>
  );
};
