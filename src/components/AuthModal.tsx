import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  KeyRound,
  Copy,
  Check,
  Globe,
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
  const [copiedDomain, setCopiedDomain] = useState(false);

  if (!isAuthOpen) return null;

  const currentHostname = typeof window !== 'undefined' ? window.location.hostname : 'stylux-arena.web.app';

  const copyDomain = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(currentHostname);
      setCopiedDomain(true);
      addToast({
        title: 'Domain Copied',
        message: `"${currentHostname}" copied to clipboard! Paste it into Firebase Console -> Auth -> Settings -> Authorized Domains.`,
        type: 'success',
      });
      setTimeout(() => setCopiedDomain(false), 3000);
    }
  };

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
    await loginWithEmail('vip@styluxarena.com', 'styluxVIP123', 'Jessica Smith');
    setIsLoading(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsAuthOpen(false)}
      id="auth-modal-overlay"
    >
      <div
        className="relative bg-white border border-pink-200 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl text-slate-900 my-auto"
        onClick={(e) => e.stopPropagation()}
        id="auth-modal"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 flex items-center justify-between bg-pink-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4 h-4 text-yellow-200 fill-yellow-200" />
            </div>
            <div>
              <h2 className="text-sm font-black text-slate-900 uppercase">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-[10px] text-slate-500">
                Sign in to save wishlist, track orders & faster checkout
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAuthOpen(false)}
            className="p-1.5 rounded-xl bg-white hover:bg-pink-100 text-slate-400 hover:text-pink-600 border border-pink-200 transition-colors cursor-pointer"
            id="close-auth-modal-btn"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 bg-[#fff8fa]">
          
          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 bg-pink-100/60 rounded-2xl border border-pink-200 text-xs font-bold">
            <button
              onClick={() => setMode('login')}
              className={`py-2 rounded-xl transition-all cursor-pointer uppercase tracking-wider ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-pink-600'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`py-2 rounded-xl transition-all cursor-pointer uppercase tracking-wider ${
                mode === 'register'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-pink-600'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* 1-Click Google OAuth */}
          <button
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full bg-white hover:bg-pink-50 text-slate-800 border border-pink-200 font-bold py-2.5 px-3 rounded-2xl text-xs flex items-center justify-center gap-2.5 transition-all shadow-xs active:scale-98 cursor-pointer"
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
            <span>{googleLoading ? 'Connecting...' : 'Continue with Google Account'}</span>
          </button>

          {/* Firebase Authorized Domain Helper Card */}
          <div className="bg-pink-50/90 border border-pink-200/80 rounded-2xl p-2.5 text-[11px] text-slate-700 flex items-center justify-between gap-2 shadow-xs">
            <div className="flex items-center gap-2 overflow-hidden">
              <Globe className="w-3.5 h-3.5 text-pink-600 shrink-0" />
              <div className="truncate">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Your App Domain</span>
                <span className="font-mono text-pink-700 font-semibold text-[10px] truncate block">
                  {currentHostname}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={copyDomain}
              className="shrink-0 bg-white hover:bg-pink-100 text-pink-700 font-bold px-2.5 py-1 rounded-xl border border-pink-200 flex items-center gap-1 text-[10px] cursor-pointer transition-colors shadow-xs"
              title="Copy domain to add to Firebase Console"
            >
              {copiedDomain ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy Domain</span>
                </>
              )}
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-pink-200 w-full" />
            <span className="bg-[#fff8fa] px-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider absolute">
              Or with Email
            </span>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3.5 text-xs">
            {mode === 'register' && (
              <div className="space-y-1">
                <label className="block text-slate-700 font-bold">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Jessica Smith"
                    className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 pl-9 border border-pink-200 focus:border-pink-500 focus:outline-none font-medium"
                    required
                  />
                  <UserIcon className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-2.5 pointer-events-none" />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-slate-700 font-bold">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. jessica@example.com"
                  className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 pl-9 border border-pink-200 focus:border-pink-500 focus:outline-none font-medium"
                  required
                />
                <Mail className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-slate-700 font-bold">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 pl-9 pr-9 border border-pink-200 focus:border-pink-500 focus:outline-none font-mono"
                  required
                />
                <Lock className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-2.5 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-pink-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div className="space-y-1">
                <label className="block text-slate-700 font-bold">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 pl-9 border border-pink-200 focus:border-pink-500 focus:outline-none font-mono"
                    required
                  />
                  <KeyRound className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-2.5 pointer-events-none" />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 active:scale-98 transition-all cursor-pointer mt-3"
              id="submit-auth-form-btn"
            >
              <span>
                {isLoading
                  ? 'Verifying...'
                  : mode === 'login'
                  ? 'Sign In to Account'
                  : 'Complete Registration'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Quick VIP Access */}
          <div className="pt-3 border-t border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
            <button
              onClick={() => loginWithGoogle('taiwoanike13@gmail.com', 'Taiwo Anike')}
              disabled={isLoading}
              className="text-[11px] text-pink-600 hover:text-pink-700 font-bold hover:underline cursor-pointer flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-pink-500 fill-pink-500" />
              <span>Instant VIP: Taiwo Anike</span>
            </button>

            <button
              onClick={handleQuickDemoLogin}
              disabled={isLoading}
              className="text-[11px] text-slate-500 hover:text-pink-600 font-medium hover:underline cursor-pointer"
            >
              Demo: Jessica Smith
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
