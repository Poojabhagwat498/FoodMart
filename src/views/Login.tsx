import React, { useState } from 'react';
import { Mail, Lock, LogIn, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
  onNavigateToRegister: () => void;
}

export default function Login({ onLoginSuccess, onNavigateToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email);
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess('sarah.jenkins@google.com');
    }, 1000);
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 flex rounded-3xl overflow-hidden shadow-xl border border-slate-100 max-w-6xl mx-auto my-6" id="login-screen-container">
      {/* Left side: Hero/Lifestyle */}
      <div className="hidden md:flex md:w-1/2 relative bg-emerald-900 text-white p-12 flex-col justify-between overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Brand */}
        <div className="relative z-10 flex items-center space-x-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-md">
            <span className="font-serif text-xl font-bold text-white">F</span>
          </div>
          <span className="text-2xl font-bold tracking-tight font-serif text-emerald-100">FoodMart</span>
        </div>

        {/* Big visual banner and statement */}
        <div className="relative z-10 my-auto py-12">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white mb-6 leading-tight">
            Freshness <br />Delivered to Your <br />
            <span className="text-emerald-400">Doorstep.</span>
          </h2>
          <p className="text-emerald-100/80 text-lg max-w-md mb-8">
            Access handpicked, organic fruits, premium dairy, and farm-to-table artisanal treats directly from local orchards.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>100% Certified Organic Harvest</span>
            </div>
            <div className="flex items-center space-x-3 text-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Express 30-Minute Local Delivery</span>
            </div>
            <div className="flex items-center space-x-3 text-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Secure Digital UPI & Card Payments</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-emerald-200/60 text-sm">
          © {new Date().getFullYear()} FoodMart Marketplace. All rights reserved.
        </div>

        {/* Giant overlay circle decoration */}
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
        <div className="absolute top-12 -right-12 w-64 h-64 rounded-full bg-emerald-800/20 blur-xl pointer-events-none" />
      </div>

      {/* Right side: Form */}
      <div className="w-full md:w-1/2 bg-white p-8 sm:p-12 md:p-16 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full">
          <div className="mb-8">
            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">Welcome Back!</h1>
            <p className="text-slate-500">Sign in to your account to resume organic shopping.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-rose-50 border-l-4 border-rose-500 rounded text-rose-800 text-sm"
              id="login-error-alert"
            >
              {error}
            </motion.div>
          )}

          {/* Social Sign-In */}
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full py-3 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 font-medium text-slate-700 flex items-center justify-center gap-3 transition-colors mb-6 disabled:opacity-50 cursor-pointer"
            id="google-signin-btn"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.463 0-6.273-2.81-6.273-6.273s2.81-6.273 6.273-6.273c1.551 0 2.962.564 4.057 1.49l3.013-3.012C18.997 1.914 15.78 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c6.8 0 12.24-5.44 12.24-12.24 0-.814-.08-1.607-.22-2.38H12.24z"
              />
            </svg>
            Sign in with Google
          </button>

          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-sm">or login with email</span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="login-email">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  id="login-email"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  placeholder="sarah.jenkins@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="login-password">
                  Password
                </label>
                <a href="#forgot" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  id="login-password"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer mt-2"
              id="submit-login-btn"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <LogIn className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm mt-8">
            New to FoodMart?{' '}
            <button
              onClick={onNavigateToRegister}
              className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors bg-transparent border-none p-0 cursor-pointer"
            >
              Create an account for free
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
