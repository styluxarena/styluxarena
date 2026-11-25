import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthOpen,
    setIsAuthOpen,
    loginWithGoogle,
    loginWithEmail,
    registerWithEmail,
    addToast,
  } = useShop();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  if (!isAuthOpen) return null;

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (error: any) {
      console.error(error);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'login') {
        if (!email.trim() || !password) {
          addToast({
            title: 'Missing Fields',
            message: 'Please provide both email and password.',
            type: 'warning',
          });
          setIsLoading(false);
          return;
        }
        await loginWithEmail(email, password);
      } else {
        if (!name.trim() || !email.trim() || !password) {
          addToast({
            title: 'Missing Fields',
            message: 'Please complete all required fields.',
            type: 'warning',
          });
          setIsLoading(false);
          return;
        }
        if (password !== confirmPassword) {
          addToast({
            title: 'Password Mismatch',
            message: 'Your passwords do not match.',
            type: 'warning',
          });
          setIsLoading(false);
          return;
        }
        await registerWithEmail(name, email, password);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = async () => {
    setIsLoading(true);
    await loginWithEmail('patron@styluxarena.com', 'styluxVIP123', 'Lady Vivienne Grey');
    setIsLoading(false);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
        id="auth-modal-overlay"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsAuthOpen(false)}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="theme-dark relative bg-[#141418]/90 backdrop-blur-2xl border border-white/20 max-w-md w-full overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.7)] text-[#FAF7F2] my-auto z-10"
          onClick={(e) => e.stopPropagation()}
          id="auth-modal"
        >
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 border border-[#d4af37]/40 flex items-center justify-center bg-white/[0.05] backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
              </div>
              <div>
                <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                  {mode === 'login' ? 'Patron Access' : 'Create Patron Portfolio'}
                </h2>
                <p className="text-[11px] text-[#a8a192] font-light">
                  Private viewings, order archives &amp; expedited concierge checkout
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAuthOpen(false)}
              className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              id="close-auth-modal-btn"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5 bg-white/[0.01]">
            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 p-1 bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 transition-all cursor-pointer uppercase tracking-widest ${
                  mode === 'login'
                    ? 'bg-[#d4af37] text-[#121216] shadow-sm'
                    : 'text-[#a8a192] hover:text-[#FAF7F2]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 transition-all cursor-pointer uppercase tracking-widest ${
                  mode === 'register'
                    ? 'bg-[#d4af37] text-[#121216] shadow-sm'
                    : 'text-[#a8a192] hover:text-[#FAF7F2]'
                }`}
              >
                Register
              </button>
            </div>

            {/* Google OAuth */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="w-full bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md text-[#FAF7F2] border border-white/10 py-3 px-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer font-medium"
              id="google-auth-btn"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{googleLoading ? 'Connecting...' : 'Continue with Google'}</span>
            </button>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-[#141418] px-3 text-[10px] uppercase tracking-widest text-[#a8a192] font-medium absolute">
                or email access
              </span>
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} className="space-y-3.5">
              {mode === 'register' && (
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#a8a192] block mb-1 font-light">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-[#a8a192] absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Lady Vivienne Grey"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] pl-9 pr-3 py-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                      required={mode === 'register'}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#a8a192] block mb-1 font-light">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#a8a192] absolute left-3 top-3" />
                  <input
                    type="email"
                    placeholder="patron@styluxarena.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] pl-9 pr-3 py-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#a8a192] block mb-1 font-light">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#a8a192] absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] pl-9 pr-10 py-2.5 focus:outline-none focus:border-[#d4af37]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-[#a8a192] hover:text-[#FAF7F2] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#a8a192] block mb-1 font-light">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#a8a192] absolute left-3 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] pl-9 pr-3 py-2.5 focus:outline-none focus:border-[#d4af37]"
                      required={mode === 'register'}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer mt-2 shadow-lg"
              >
                {isLoading ? 'Processing...' : mode === 'login' ? 'Authenticate Patron' : 'Register Portfolio'}
              </button>
            </form>

            {/* Quick Demo Access */}
            <div className="pt-2 border-t border-white/10 text-center">
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="text-[11px] uppercase tracking-wider text-[#d4af37] hover:text-white transition-colors cursor-pointer"
              >
                Quick Demo: Sign In as Registered VIP Patron
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
