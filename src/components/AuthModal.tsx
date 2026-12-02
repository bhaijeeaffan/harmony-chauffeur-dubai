import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, login, navigate } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+971 50 ');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    login({
      name: mode === 'signup' ? name.trim() : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email.trim(),
      phone: phone.trim() || '+971 50 482 1900',
      tier: 'Harmony Private Member',
    });
    navigate({ page: 'account' });
  };

  const handleDemoLogin = () => {
    login({
      name: 'Layla Al-Hashemi',
      email: 'layla@harmonyguest.ae',
      phone: '+971 50 482 1900',
      tier: 'Harmony Private Member',
    });
    navigate({ page: 'account' });
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAuthModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Member Sign In"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/10 dark:border-white/10 p-7 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-1 p-1 rounded-full bg-[#F1F1F2] dark:bg-[#24262B]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white dark:bg-[#1B1C20] text-[#1A1A1A] dark:text-white shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#9C9EA6]'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white dark:bg-[#1B1C20] text-[#1A1A1A] dark:text-white shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#9C9EA6]'
                  }`}
                >
                  Create Account
                </button>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close sign in dialog"
                className="w-9 h-9 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="font-display text-2xl font-light tracking-tight mb-1">
              {mode === 'login' ? 'Welcome back.' : 'Join Harmony Private.'}
            </h2>
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mb-6">
              Access upcoming Dubai chauffeur itineraries, receipts, and one-tap rebooking.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'signup' && (
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Omar Al-Futtaim"
                    className="w-full h-11 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guest@company.ae"
                  required
                  className="w-full h-11 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                />
              </div>

              {mode === 'signup' && (
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                    Mobile / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 000 0000"
                    className="w-full h-11 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full h-11 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400 px-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-[0.14em] font-medium hover:opacity-90 transition-opacity cursor-pointer mt-2"
              >
                {mode === 'login' ? 'Sign In' : 'Create Member Account'}
              </button>
            </form>

            <div className="mt-5 pt-5 border-t border-black/8 dark:border-white/10">
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full h-11 px-4 rounded-full border border-black/15 dark:border-white/15 text-xs font-medium text-[#1A1A1A] dark:text-[#F4F4F6] hover:bg-[#F1F1F2] dark:hover:bg-[#24262B] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue as Demo Member (Layla Al-Hashemi)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
