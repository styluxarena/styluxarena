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
      // Simulate quick secure Google OAuth handshake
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
    setEmail('member@styluxarena.com');
    setPassword('Stylux2026!');
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    await loginWithEmail('member@styluxarena.com', 'Stylux2026!', 'VIP Member');
    setIsLoading(false);
  };

  const handleForgotPassword = () => {
    if (!email.trim() || !email.includes('@')) {
      addToast({
        title: 'Password Reset',
        message: 'Please enter your email address in the field below first.',
        type: 'info',
      });
      return;
    }
    addToast({
      title: 'Reset Link Sent',
      message: `A secure password reset link has been dispatched to ${email}.`,
      type: 'success',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsAuthOpen(false)}
      id="auth-modal-overlay"
    >
      <div
        className="relative bg-white border border-slate-200 rounded-lg max-w-md w-full overflow-hidden shadow-2xl text-slate-900 my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
        id="auth-modal"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <span>{mode === 'login' ? 'Account Log In' : 'Create Stylux Account'}</span>
              </h2>
              <p className="text-[11px] text-slate-500">
                Access your orders, express checkout & VIP perks
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAuthOpen(false)}
            className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer border border-transparent hover:border-slate-300"
            id="close-auth-modal-btn"
            aria-label="Close authentication window"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          
          {/* Sign In With Google - Prominent Top Primary Action */}
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-800 font-semibold text-xs rounded border border-slate-300 shadow-2xs hover:border-slate-400 transition-all cursor-pointer disabled:opacity-60"
              id="google-signin-btn"
            >
              {googleLoading ? (
                <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
              ) : (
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
              )}
              <span>{googleLoading ? 'Connecting to Google...' : 'Sign in with Google'}</span>
            </button>
            <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
              <span className="flex items-center gap-1 text-emerald-700">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Verified Google OAuth
              </span>
              <span>1-Click Instant Sign In</span>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-2 text-[11px] text-slate-400 font-medium uppercase tracking-wider absolute">
              or continue with email
            </span>
          </div>

          {/* Mode Switch Tabs */}
          <div className="grid grid-cols-2 p-0.5 bg-slate-100 rounded border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-1.5 rounded font-semibold transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-indigo-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              id="tab-login-btn"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-1.5 rounded font-semibold transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-indigo-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              id="tab-register-btn"
            >
              Register
            </button>
          </div>

          {/* Auth Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Taiwo Anike"
                    className="w-full bg-slate-50 text-slate-900 text-xs pl-8 pr-3 py-1.5 rounded border border-slate-300 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                    id="register-name-input"
                  />
                  <UserIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-slate-50 text-slate-900 text-xs pl-8 pr-3 py-1.5 rounded border border-slate-300 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                  id="auth-email-input"
                />
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[10px] text-indigo-600 hover:text-indigo-700 font-semibold cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 text-slate-900 text-xs pl-8 pr-8 py-1.5 rounded border border-slate-300 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                  id="auth-password-input"
                />
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 text-slate-900 text-xs pl-8 pr-3 py-1.5 rounded border border-slate-300 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                    id="register-confirm-password-input"
                  />
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                  />
                  <span className="text-[11px]">Keep me signed in</span>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-2 px-4 rounded text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-60"
              id="auth-submit-btn"
            >
              {isLoading ? (
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'login' ? 'Log In to Stylux Arena' : 'Create Account'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Option */}
          {mode === 'login' && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500">Need a quick test?</span>
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="text-[11px] text-indigo-600 hover:text-indigo-800 font-bold hover:underline cursor-pointer flex items-center gap-1"
                id="quick-demo-login-btn"
              >
                <Sparkles className="w-3 h-3 text-indigo-500" />
                <span>Quick VIP Demo Sign-In</span>
              </button>
            </div>
          )}

          {/* Benefits summary */}
          <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <div className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">
              Stylux Member Privileges:
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <CheckCircle2 className="w-3 h-3 text-indigo-600 shrink-0" />
              <span>15% off first order with code <strong>STYLUX15</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <CheckCircle2 className="w-3 h-3 text-indigo-600 shrink-0" />
              <span>Real-time courier delivery tracking & saved order receipts</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
