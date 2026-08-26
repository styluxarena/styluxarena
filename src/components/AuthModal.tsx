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
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  KeyRound,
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
  const [rememberMe, setRememberMe] = useState(true);

  if (!isAuthOpen) return null;

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      await loginWithGoogle('taiwoanike13@gmail.com', 'Taiwo Anike');
    } catch (error) {
      addToast({
        title: 'Sign In Failed',
        message: 'Could not complete Google authentication.',
        type: 'warning',
      });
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
        await new Promise((resolve) => setTimeout(resolve, 500));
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
        await new Promise((resolve) => setTimeout(resolve, 500));
        await registerWithEmail(name, email, password);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    await loginWithEmail('taiwoanike13@gmail.com', 'demo1234');
    setIsLoading(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsAuthOpen(false)}
      id="auth-modal-overlay"
    >
      <div
        className="relative bg-slate-900 border border-slate-800 rounded-lg max-w-md w-full overflow-hidden shadow-2xl text-slate-100 my-auto"
        onClick={(e) => e.stopPropagation()}
        id="auth-modal"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {mode === 'login' ? 'Welcome Back' : 'Create Luxury Account'}
              </h2>
              <p className="text-[10px] text-slate-400">
                Unlock exclusive warehouse rates & order tracking
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAuthOpen(false)}
            className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-700"
            id="close-auth-modal-btn"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4">
          
          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-950 rounded border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setMode('login')}
              className={`py-1.5 rounded transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`py-1.5 rounded transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              New VIP Account
            </button>
          </div>

          {/* 1-Click Google OAuth Integration */}
          <button
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold py-2 px-3 rounded text-xs flex items-center justify-center gap-2.5 transition-all shadow-xs active:scale-98 cursor-pointer"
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

          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-800 w-full" />
            <span className="bg-slate-900 px-2 text-[10px] uppercase font-bold text-slate-500 tracking-wider absolute">
              Or email credentials
            </span>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3 text-xs">
            {mode === 'register' && (
              <div className="space-y-1">
                <label className="block text-slate-300 font-semibold">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Taiwo Anike"
                    className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 pl-8 border border-slate-700 focus:border-amber-500 focus:outline-none"
                    required
                  />
                  <UserIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-slate-300 font-semibold">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. taiwoanike13@gmail.com"
                  className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 pl-8 border border-slate-700 focus:border-amber-500 focus:outline-none"
                  required
                />
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-slate-300 font-semibold">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 pl-8 pr-8 border border-slate-700 focus:border-amber-500 focus:outline-none"
                  required
                />
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div className="space-y-1">
                <label className="block text-slate-300 font-semibold">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 pl-8 border border-slate-700 focus:border-amber-500 focus:outline-none"
                    required
                  />
                  <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-2 rounded text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-98 transition-all cursor-pointer mt-2"
              id="submit-auth-form-btn"
            >
              <span>
                {isLoading
                  ? 'Verifying...'
                  : mode === 'login'
                  ? 'Sign In to Account'
                  : 'Complete VIP Registration'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="pt-2 border-t border-slate-800 text-center">
            <button
              onClick={handleQuickDemoLogin}
              disabled={isLoading}
              className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold hover:underline cursor-pointer"
            >
              1-Click Demo Login as Taiwo Anike
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
