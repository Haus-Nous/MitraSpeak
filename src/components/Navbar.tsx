'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Flame,
  Award,
  Sun,
  Moon,
  Type,
  Volume2,
  BookMarked,
  MessageCircle,
  LayoutDashboard,
  LogOut,
  LogIn,
  User as UserIcon,
  Menu,
  X,
  Sparkles,
  Languages,
  BookOpen,
} from 'lucide-react';
import { useAccessibility } from './ui/AccessibilityProvider';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { fontSize, cycleFontSize, highContrast, toggleContrast, soundSpeed, setSoundSpeed } =
    useAccessibility();

  const [user, setUser] = useState<any | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {}
      }
    }

    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
    fetch('/api/auth/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => {
        if (!res.ok) throw new Error('Unauthenticated');
        return res.json();
      })
      .then((data) => {
        if (data.authenticated && data.user) {
          setUser(data.user);
          if (typeof window !== 'undefined') {
            localStorage.setItem('user', JSON.stringify(data.user));
          }
        } else {
          setUser(null);
          if (typeof window !== 'undefined') {
            localStorage.removeItem('user');
            localStorage.removeItem('auth_token');
          }
        }
      })
      .catch(() => {
        if (typeof window !== 'undefined' && !localStorage.getItem('user')) {
          setUser(null);
        }
      });
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
      localStorage.removeItem('auth_token');
    }
    setUser(null);
    router.push('/login');
    router.refresh();
  };

  const navLinks = [
    {
      href: '/classroom',
      label: 'Classroom',
      labelHindi: 'दीदी की कक्षा',
      icon: Sparkles,
      accent: 'bg-tealbrand-500 text-white',
      iconTint: 'text-tealbrand-600',
    },
    {
      href: '/grammar',
      label: 'Golden Rules',
      labelHindi: '22 सुनहरे नियम',
      icon: BookOpen,
      accent: 'bg-sunshine-400 text-ink-900',
      iconTint: 'text-sunshine-600',
    },
    {
      href: '/scenarios',
      label: 'Scenarios',
      labelHindi: 'बातचीत',
      icon: MessageCircle,
      accent: 'bg-coral-500 text-white',
      iconTint: 'text-coral-500',
    },
    {
      href: '/translate-coach',
      label: 'Translate',
      labelHindi: 'अनुवाद & सुधार',
      icon: Languages,
      accent: 'bg-cobalt-500 text-white',
      iconTint: 'text-cobalt-500',
    },
    {
      href: '/learn',
      label: 'Learn Hub',
      labelHindi: 'मुहावरे',
      icon: Sparkles,
      accent: 'bg-lavender-500 text-white',
      iconTint: 'text-lavender-500',
    },
    {
      href: '/vocabulary',
      label: 'Vocabulary',
      labelHindi: 'शब्दकोश',
      icon: BookMarked,
      accent: 'bg-emerald-500 text-white',
      iconTint: 'text-emerald-600',
    },
    {
      href: '/dashboard',
      label: 'Progress',
      labelHindi: 'प्रगति',
      icon: LayoutDashboard,
      accent: 'bg-ink-900 text-white',
      iconTint: 'text-ink-900',
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 transition-colors ${
        highContrast
          ? 'bg-slate-950 border-amber-400 text-amber-100'
          : 'bg-cream-100/90 backdrop-blur-md border-ink-900/10 text-ink-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          {/* Playful Studio Brand Mark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-2xl p-1 focus:outline-none focus:ring-4 focus:ring-cobalt-400"
            >
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-lg border-2 transition-transform hover:rotate-3 ${
                  highContrast
                    ? 'bg-amber-400 text-black border-white'
                    : 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                }`}
              >
                BE
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-xl sm:text-2xl font-black tracking-tight">
                    BoloEnglish
                  </span>
                  <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-cobalt-500 text-white">
                    AI
                  </span>
                </div>
                <span className="text-[11px] font-bold text-tealbrand-700 mt-0.5">
                  बोलोEnglish &bull; आरती दीदी
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Pills */}
          <nav className="hidden xl:flex items-center gap-1.5" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center px-3.5 py-1.5 rounded-2xl text-xs font-black transition-all ${
                    isActive
                      ? highContrast
                        ? 'bg-amber-400 text-black border-2 border-white shadow'
                        : `${item.accent} shadow-tactile border-2 border-ink-900/15`
                      : highContrast
                      ? 'text-amber-200 hover:bg-slate-800'
                      : 'text-ink-900/75 hover:bg-white hover:text-ink-900 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className={`w-3.5 h-3.5 ${isActive ? '' : item.iconTint}`} />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-[10px] font-bold opacity-85">{item.labelHindi}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Header: Streak, Points & Accessibility Controls */}
          <div className="flex items-center gap-2">
            {user && (
              <div className="hidden lg:flex items-center gap-2">
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 text-xs font-black ${
                    highContrast
                      ? 'bg-slate-900 border-amber-400 text-amber-300'
                      : 'bg-sunshine-100 border-sunshine-400 text-ink-900'
                  }`}
                  title="Daily Practice Streak (लगातार दिन)"
                >
                  <Flame className="w-4 h-4 fill-current text-coral-500" />
                  <span>{user.streakCount || 7} दिन</span>
                </div>

                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 text-xs font-black ${
                    highContrast
                      ? 'bg-slate-900 border-emerald-400 text-emerald-300'
                      : 'bg-lavender-100 border-lavender-300 text-cobalt-700'
                  }`}
                  title="Fluency Points (अंक)"
                >
                  <Award className="w-4 h-4 text-cobalt-500" />
                  <span>{user.totalPoints || 640} अंक</span>
                </div>
              </div>
            )}

            {/* Accessibility Quick Toolbar */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-white/90 border-2 border-ink-900/10 shadow-sm">
              <button
                type="button"
                onClick={cycleFontSize}
                aria-label={`Current font size: ${fontSize}. Click to enlarge for seniors.`}
                title={`Font Size: ${fontSize}`}
                className={`!min-h-[40px] px-2.5 py-1.5 rounded-full text-xs font-black flex items-center justify-center transition-all ${
                  highContrast
                    ? 'bg-slate-700 text-amber-300'
                    : 'bg-cream-100 text-ink-900 hover:bg-sunshine-200'
                }`}
              >
                <Type className="w-3.5 h-3.5 text-cobalt-600" />
                <span className="ml-1 uppercase text-[10px]">
                  {fontSize === 'normal' ? '1x' : fontSize === 'large' ? '1.5x' : '2x'}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleContrast}
                aria-label="Toggle High Contrast Mode"
                title="Toggle High Contrast"
                className={`!min-h-[40px] !min-w-[40px] p-2 rounded-full transition-all flex items-center justify-center ${
                  highContrast
                    ? 'bg-amber-400 text-black font-bold'
                    : 'bg-cream-100 text-ink-900 hover:bg-lavender-100'
                }`}
              >
                {highContrast ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setSoundSpeed(soundSpeed <= 0.85 ? 1.0 : 0.75)}
                aria-label="Toggle Slowed Speech (धीमी आवाज़)"
                title={`Audio Speed: ${soundSpeed}x (${soundSpeed <= 0.85 ? 'धीमी / Slow' : 'सामान्य / Normal'})`}
                className={`!min-h-[40px] px-2.5 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1 ${
                  soundSpeed <= 0.85
                    ? 'bg-tealbrand-500 text-white'
                    : 'bg-cream-100 text-ink-900 hover:bg-tealbrand-100'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">
                  {soundSpeed <= 0.85 ? '0.75x धीमा' : '1.0x'}
                </span>
              </button>
            </div>

            {/* App Install Button */}
            <Link
              href="/install"
              title="Install App on Phone"
              className="hidden sm:flex items-center gap-1 px-3 py-2 rounded-full text-xs font-black bg-blush-100 text-ink-900 hover:bg-blush-200 border-2 border-blush-200 transition-colors"
            >
              <span>📲</span>
              <span>ऐप</span>
            </Link>

            {/* User Session Profile & Switcher */}
            {user ? (
              <div className="flex items-center gap-1.5">
                <span
                  title={user.email}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-xs sm:text-sm font-black truncate max-w-[130px] text-ink-900 border-2 border-ink-900/15 shadow-sm"
                >
                  <UserIcon className="w-3.5 h-3.5 text-cobalt-500 shrink-0" />
                  <span className="truncate">{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign Out (खाता बदलें / बाहर निकलें)"
                  aria-label="Sign out of account"
                  className="!min-h-[42px] !min-w-[42px] p-2 rounded-full bg-white border-2 border-ink-900/15 hover:bg-coral-100 hover:text-coral-600 transition-colors flex items-center justify-center"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/login"
                  className="px-3.5 py-2 rounded-full font-black text-xs sm:text-sm border-2 border-ink-900/20 bg-white text-ink-900 hover:bg-cream-200 transition-colors flex items-center gap-1"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>प्रवेश</span>
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-full font-black text-xs sm:text-sm bg-ink-900 text-white hover:bg-cobalt-600 shadow-tactile flex items-center gap-1 transition-colors"
                >
                  <span>खाता बनाएँ</span>
                </Link>
              </div>
            )}

            {/* Mobile/Tablet Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden !min-h-[44px] !min-w-[44px] p-2 rounded-full bg-white border-2 border-ink-900/15 flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-ink-900" /> : <Menu className="w-5 h-5 text-ink-900" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t-2 border-ink-900/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-fadeIn">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-black bg-white border-2 border-ink-900/10 hover:border-cobalt-500 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.accent}`}>
                    <item.icon className="w-4 h-4" />
                  </span>
                  <span>{item.label}</span>
                </div>
                <span className="text-xs text-ink-900/65 font-bold">{item.labelHindi}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
