'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { StudyBuddyDoodle } from '@/components/PlayfulIllustrations';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export default function LoginPage() {
  const router = useRouter();
  const { highContrast } = useAccessibility();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed. Please verify your credentials.');
      } else {
        if (data.token) {
          localStorage.setItem('auth_token', data.token);
        }
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        if (data.user?.role === 'ADMIN') {
          router.push('/admin');
        } else {
          router.push('/dashboard');
        }
        router.refresh();
      }
    } catch (err) {
      setError('A network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role: 'learner' | 'admin') => {
    if (role === 'learner') {
      setEmail('shanti.devi@boloenglish.com');
      setPassword('BoloPass123!');
    } else {
      setEmail('aarti.didi@boloenglish.com');
      setPassword('BoloPass123!');
    }
  };

  return (
    <div className="max-w-md mx-auto my-6 space-y-6">
      {/* Template 3 Sunshine Yellow Welcome Card + Electric Cobalt Pill CTA */}
      <div
        className={`p-7 sm:p-8 rounded-[36px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-sunshine-400 border-ink-900 text-ink-900 shadow-tactile-lg'
        }`}
      >
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <StudyBuddyDoodle className="w-24 h-24 animate-float-slow" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Welcome Back!</h1>
          <p className="text-sm font-bold opacity-80 mt-1">
            प्रवेश करें &bull; Sign in to continue learning with Aarti Didi
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-2xl mb-5 bg-white border-2 border-coral-500 text-coral-600 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm font-black">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-xs font-black uppercase tracking-wider mb-1.5 opacity-80">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-5 py-3.5 rounded-full border-2 border-ink-900 bg-white text-ink-900 font-bold min-h-[52px] focus:outline-none focus:ring-4 focus:ring-cobalt-300"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-black uppercase tracking-wider mb-1.5 opacity-80">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-5 py-3.5 rounded-full border-2 border-ink-900 bg-white text-ink-900 font-bold min-h-[52px] focus:outline-none focus:ring-4 focus:ring-cobalt-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all border-2 border-ink-900 shadow-tactile ${
              loading
                ? 'opacity-60 cursor-not-allowed bg-cream-200'
                : 'bg-cobalt-500 text-white hover:bg-cobalt-600'
            }`}
          >
            {loading ? 'Authenticating...' : 'SIGN IN'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-7 pt-5 border-t-2 border-ink-900/15">
          <p className="text-xs font-black uppercase tracking-wider opacity-70 mb-3 text-center">
            One-Click Demo Credentials
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => fillDemo('learner')}
              className="!min-h-[46px] px-3 py-2.5 rounded-full bg-white border-2 border-ink-900 text-xs font-black hover:bg-cream-100 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <User className="w-3.5 h-3.5 text-cobalt-500" />
              <span>Shanti Devi</span>
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin')}
              className="!min-h-[46px] px-3 py-2.5 rounded-full bg-white border-2 border-ink-900 text-xs font-black hover:bg-cream-100 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-coral-500" />
              <span>Admin (Didi)</span>
            </button>
          </div>
        </div>

        <p className="text-center text-sm mt-6 font-bold">
          Don&apos;t have an account yet?{' '}
          <Link href="/register" className="font-black text-cobalt-700 underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
