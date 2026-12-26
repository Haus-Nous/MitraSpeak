'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Mic, MessageCircle, LayoutDashboard } from 'lucide-react';
import { useAccessibility } from './ui/AccessibilityProvider';

export default function BottomNav() {
  const pathname = usePathname();
  const { highContrast } = useAccessibility();

  // 4 Core Pillars matching the top architecture, with Voice Practice highlighted as hero
  const navTabs = [
    {
      href: '/classroom',
      labelEnglish: 'Learn',
      labelHindi: 'सीखें',
      icon: BookOpen,
      isActive: (path: string) =>
        path.startsWith('/classroom') ||
        path.startsWith('/grammar') ||
        path.startsWith('/rules') ||
        path.startsWith('/learn'),
    },
    {
      href: '/voice',
      labelEnglish: 'Speak',
      labelHindi: 'बोलें (Hero)',
      icon: Mic,
      isHero: true,
      isActive: (path: string) =>
        path.startsWith('/voice') ||
        path.startsWith('/translate-coach') ||
        path.startsWith('/roleplay'),
    },
    {
      href: '/scenarios',
      labelEnglish: 'Scenarios',
      labelHindi: 'बातचीत',
      icon: MessageCircle,
      isActive: (path: string) => path.startsWith('/scenarios') || path.startsWith('/vocabulary'),
    },
    {
      href: '/dashboard',
      labelEnglish: 'Progress',
      labelHindi: 'प्रगति',
      icon: LayoutDashboard,
      isActive: (path: string) => path === '/dashboard' || path === '/',
    },
  ];

  return (
    <div className="fixed bottom-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Bottom Navigation Bar"
        className={`max-w-xl mx-auto rounded-[28px] p-2 pointer-events-auto border-2 transition-colors shadow-2xl ${
          highContrast
            ? 'bg-slate-950 border-amber-400 text-white'
            : 'bg-ink-900/95 backdrop-blur-md border-white/15 text-white'
        }`}
      >
        <div className="grid grid-cols-4 gap-1.5 items-center">
          {navTabs.map((tab) => {
            const active = tab.isActive(pathname);
            const Icon = tab.icon;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center justify-center h-16 rounded-[22px] transition-all select-none touch-target relative ${
                  active
                    ? highContrast
                      ? 'bg-amber-400 text-black font-black shadow-md'
                      : tab.isHero
                      ? 'bg-coral-500 text-white font-black shadow-md'
                      : 'bg-white text-ink-900 font-black shadow-md'
                    : tab.isHero
                    ? 'bg-coral-500/20 text-sunshine-300 hover:bg-coral-500/35'
                    : highContrast
                    ? 'hover:bg-slate-900 text-amber-200'
                    : 'text-white/75 hover:text-white hover:bg-white/10'
                }`}
              >
                <div className="relative flex items-center gap-1">
                  <Icon
                    className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      active ? 'scale-105' : ''
                    } transition-transform`}
                  />
                  {tab.isHero && !active && (
                    <span className="absolute -top-1 -right-2 w-2.5 h-2.5 bg-sunshine-400 rounded-full animate-pulse ring-2 ring-ink-900" />
                  )}
                </div>
                <span className="text-[11px] sm:text-xs font-black tracking-tight mt-0.5 leading-none">
                  {tab.labelEnglish}
                </span>
                <span
                  className={`text-[10px] leading-none mt-1 truncate max-w-[85px] font-bold ${
                    active ? (tab.isHero ? 'text-white/95' : 'text-cobalt-600') : 'text-white/60'
                  }`}
                >
                  {tab.labelHindi}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
