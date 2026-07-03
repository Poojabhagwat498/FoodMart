import React, { useState } from 'react';
import { Mail, Lock, User, Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterProps {
  onRegisterSuccess: (email: string, name: string) => void;
  onNavigateToLogin: () => void;
}

export default function Register({ onRegisterSuccess, onNavigateToLogin }: RegisterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name) {
      setError('Please provide your full name.');
      return;
    }
    if (!email) {
      setError('Please provide your email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onRegisterSuccess(email, name);
    }, 1200);
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 flex rounded-3xl overflow-hidden shadow-xl border border-slate-100 max-w-6xl mx-auto my-6" id="register-screen-container">
      {/* Left pane: Benefits and Perks */}
      <div className="hidden md:flex md:w-1/2 relative bg-emerald-900 text-white p-12 flex-col justify-between overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Brand logo */}
        <div className="relative z-10 flex items-center space-x-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-md">
            <span className="font-serif text-xl font-bold text-white">F</span>
          </div>
          <span className="text-2xl font-bold tracking-tight font-serif text-emerald-100">FoodMart</span>
        </div>

        {/* Dynamic Title */}
        <div className="relative z-10 my-auto py-12">
          <span className="inline-block px-3 py-1 bg-emerald-800/60 border border-emerald-700/80 rounded-full text-xs font-semibold text-emerald-300 tracking-wider uppercase mb-6">
            Join the FoodMart Plus Circle
          </span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white mb-6 leading-tight">
            Freshness at Your <br />
            <span className="text-emerald-400">Doorstep.</span>
          </h2>
          <p className="text-emerald-100/70 text-base max-w-sm mb-10">
            Sign up to gain instant access to member-only seasonal discounts, zero-delivery fee benefits, and prioritized local express tracking.
          </p>

          {/* Benefit Cards / Pills */}
          <div className="space-y-4">
            <div className="p-4 bg-emerald-800/40 border border-emerald-700/40 rounded-2xl flex items-start space-x-4">
              <div className="p-2 bg-emerald-700/60 rounded-xl text-emerald-400 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white">100% Organic Products</h4>
                <p className="text-sm text-emerald-200/70">Verified pesticide-free and direct from bio-organic family orchards.</p>
              </div>
            </div>

            <div className="p-4 bg-emerald-800/40 border border-emerald-700/40 rounded-2xl flex items-start space-x-4">
              <div className="p-2 bg-emerald-700/60 rounded-xl text-emerald-400 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white">30-Min Local Delivery</h4>
                <p className="text-sm text-emerald-200/70">Hyperlocal rapid-couriers deliver freshness without intermediate refrigeration lag.</p>
              </div>
            </div>

            <div className="p-4 bg-emerald-800/40 border border-emerald-700/40 rounded-2xl flex items-start space-x-4">
              <div className="p-2 bg-emerald-700/60 rounded-xl text-emerald-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Secure Digital Payments</h4>
                <p className="text-sm text-emerald-200/70">Protected transactions through major credit cards, NetBanking, and UPI protocols.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer legal */}
        <div className="relative z-10 text-emerald-200/60 text-xs">
          By signing up, you agree to our Terms of Service & Privacy Policy rules.
        </div>

        {/* Radial designs */}
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-emerald-800/40 blur-3xl pointer-events-none" />
      </div>

      {/* Right pane: Form */}
      <div className="w-full md:w-1/2 bg-white p-8 sm:p-12 md:p-16 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full">
          <div className="mb-8">
            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">Create an Account</h1>
            <p className="text-slate-500">Join free today and unlock ₹150 flat off your first delivery.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-rose-50 border-l-4 border-rose-500 rounded text-rose-800 text-sm"
              id="register-error-alert"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="reg-name">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  id="reg-name"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  placeholder="Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="reg-email">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  id="reg-email"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  placeholder="s.jenkins@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="reg-phone">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-5 h-5" />
                </div>
                <input
                  type="tel"
                  id="reg-phone"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  placeholder="+1 (555) 012-3456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="reg-password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  id="reg-password"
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
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer mt-4"
              id="submit-register-btn"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Social Signups */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-sm">or sign up with</span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onRegisterSuccess('google@gmail.com', 'Google User')} 
              className="py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 font-medium text-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.463 0-6.273-2.81-6.273-6.273s2.81-6.273 6.273-6.273c1.551 0 2.962.564 4.057 1.49l3.013-3.012C18.997 1.914 15.78 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c6.8 0 12.24-5.44 12.24-12.24 0-.814-.08-1.607-.22-2.38H12.24z"/>
              </svg>
              Google
            </button>
            <button 
              onClick={() => onRegisterSuccess('apple@icloud.com', 'Apple User')} 
              className="py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 font-medium text-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
            >
              <svg className="w-4 h-4 fill-slate-800" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.56 2.95-1.39z"/>
              </svg>
              Apple
            </button>
          </div>

          <p className="text-center text-slate-500 text-sm mt-6">
            Already have an account?{' '}
            <button
              onClick={onNavigateToLogin}
              className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors bg-transparent border-none p-0 cursor-pointer"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
