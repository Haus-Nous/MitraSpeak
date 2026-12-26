'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sparkles,
  BookOpen,
  Layers,
  Mic,
  Languages,
  Bot,
  MessageCircle,
  BookMarked,
  LayoutDashboard,
} from 'lucide-react';

export type AppSection = 'learn' | 'speak' | 'scenarios' | 'progress';

interface SubItem {
  href: string;
  label: string;
  hindi: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPaths?: string[];
}

const SECTION_CONFIG: Record<
  AppSection,
  { title: string; hindi: string; accent: string; items: SubItem[] }
> = {
  learn: {
    title: 'Continue Learning',
    hindi: 'कक्षा और नियम',
    accent: 'bg-chalkboard-800 text-white border-wood-400',
    items: [
      { href: '/classroom', label: 'Classroom (Level 0)', hindi: 'दीदी की कक्षा', icon: Sparkles },
      { href: '/grammar', label: '22 Golden Rules', hindi: 'सुनहरे नियम', icon: BookOpen },
      { href: '/rules', label: 'Rules Index', hindi: 'सभी नियम सूची', icon: Layers },
      { href: '/learn', label: 'Idioms & Grammar Hub', hindi: 'मुहावरे और वाक्य', icon: BookMarked },
    ],
  },
  speak: {
    title: 'Practise Speaking',
    hindi: 'आवाज़ से बोलें',
    accent: 'bg-coral-500 text-white border-ink-900',
    items: [
      { href: '/voice', label: 'Voice Classroom (Hero)', hindi: 'दीदी से सीधी बात', icon: Mic },
      { href: '/translate-coach', label: 'Translate & Fix', hindi: 'हिंदी → अंग्रेजी', icon: Languages },
      { href: '/roleplay', label: 'Roleplay Simulator', hindi: 'ऑडियो वेव अभ्यास', icon: Bot },
    ],
  },
  scenarios: {
    title: 'Explore Everyday Scenarios',
    hindi: 'रोज़मर्रा की बातचीत',
    accent: 'bg-cork-500 text-white border-wood-300',
    items: [
      { href: '/scenarios', label: '5 Everyday Scenarios', hindi: 'बाज़ार, डॉक्टर, परिवार', icon: MessageCircle },
      { href: '/vocabulary', label: 'My Word Notebook', hindi: 'मेरा शब्दकोश', icon: BookMarked },
    ],
  },
  progress: {
    title: 'Progress',
    hindi: 'मेरी प्रगति',
    accent: 'bg-cobalt-500 text-white border-ink-900',
    items: [
      { href: '/dashboard', label: 'Progress Binder', hindi: 'साप्ताहिक प्रगति', icon: LayoutDashboard },
      { href: '/vocabulary', label: 'Saved Word Bank', hindi: 'सहेजे गए शब्द', icon: BookMarked },
    ],
  },
};

export default function SectionSubNav({ section }: { section: AppSection }) {
  const pathname = usePathname();
  const cfg = SECTION_CONFIG[section];

  return (
    <div className="bg-white/95 border-2 border-ink-900/15 rounded-[24px] p-2.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div className="flex items-center gap-2 px-2">
        <span className={`px-3 py-1 rounded-full text-xs font-black border ${cfg.accent}`}>
          {cfg.title}
        </span>
        <span className="text-xs font-bold opacity-65 hidden md:inline">{cfg.hindi}</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {cfg.items.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`!min-h-[42px] px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 border-2 transition-all ${
                isActive
                  ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-sm'
                  : 'bg-cream-50 text-ink-900/75 border-transparent hover:bg-cream-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
              <span className="hidden lg:inline text-[10px] opacity-70">({item.hindi})</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
