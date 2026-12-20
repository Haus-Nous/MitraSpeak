import React from 'react';

export type ProficiencyTier = 'all' | 'level_0' | 'beginner' | 'intermediate' | 'advanced';

export interface LevelMetadata {
  id: 'level_0' | 'beginner' | 'intermediate' | 'advanced';
  title: string;
  titleHindi: string;
  taglineHindi: string;
  description: string;
  colorScheme: {
    bg: string;
    text: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    activeTab: string;
    iconColor: string;
  };
  recommendedFor: string;
}

export const PROFICIENCY_TIERS: Record<'level_0' | 'beginner' | 'intermediate' | 'advanced', LevelMetadata> = {
  level_0: {
    id: 'level_0',
    title: 'Level 0: Foundations',
    titleHindi: 'स्तर 0: बुनियादी व्याकरण',
    taglineHindi: 'बिल्कुल शुरुआत से: is/am/are, was/were और वाक्य निर्माण',
    description: 'Absolute beginner essentials: subject-verb agreement (I am, He/She is), past auxiliary (was/were), and Subject + Verb + Object sentence building.',
    colorScheme: {
      bg: 'bg-tealbrand-50',
      text: 'text-tealbrand-700',
      border: 'border-tealbrand-200',
      badgeBg: 'bg-tealbrand-100 text-tealbrand-700',
      badgeText: 'text-tealbrand-700',
      activeTab: 'bg-tealbrand-500 text-white shadow-tactile',
      iconColor: 'text-tealbrand-600',
    },
    recommendedFor: 'Absolute beginners, kids, or adult learners starting English grammar from scratch.',
  },
  beginner: {
    id: 'beginner',
    title: 'Beginner',
    titleHindi: 'शुरुआती स्तर',
    taglineHindi: 'बिना झिझक शुरुआत करें • Foundation & Daily Survival',
    description: 'Everyday greetings, buying vegetables, talking to family, and essential sentence structures (is/am/are, has/have).',
    colorScheme: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-900',
      border: 'border-emerald-300',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      badgeText: 'text-emerald-700',
      activeTab: 'bg-emerald-500 text-white shadow-tactile',
      iconColor: 'text-emerald-600',
    },
    recommendedFor: 'Those who feel nervous starting or want to master daily essentials first.',
  },
  intermediate: {
    id: 'intermediate',
    title: 'Intermediate',
    titleHindi: 'मध्यम स्तर',
    taglineHindi: 'सामाजिक शिष्टाचार और व्यावहारिक बातचीत • Conversational Fluency',
    description: 'Doctor clinic visits, polite requests (could you please), polite WhatsApp messages, and prepositions.',
    colorScheme: {
      bg: 'bg-sunshine-50',
      text: 'text-ink-900',
      border: 'border-sunshine-400',
      badgeBg: 'bg-sunshine-200 text-ink-900',
      badgeText: 'text-sunshine-600',
      activeTab: 'bg-sunshine-400 text-ink-900 shadow-tactile',
      iconColor: 'text-sunshine-600',
    },
    recommendedFor: 'Learners who know basic words and want to build confidence in public & clinic scenarios.',
  },
  advanced: {
    id: 'advanced',
    title: 'Advanced',
    titleHindi: 'उन्नत स्तर',
    taglineHindi: 'पूर्ण आत्मविश्वास और धाराप्रवाह बातचीत • Nuanced & Confident Mastery',
    description: 'Airport directions, parent-teacher conferences, tense mastery (do/does/did, since/for), and rich expressions.',
    colorScheme: {
      bg: 'bg-lavender-100',
      text: 'text-cobalt-700',
      border: 'border-lavender-300',
      badgeBg: 'bg-cobalt-100 text-cobalt-700',
      badgeText: 'text-cobalt-600',
      activeTab: 'bg-cobalt-500 text-white shadow-tactile',
      iconColor: 'text-cobalt-500',
    },
    recommendedFor: 'Learners ready for complex multi-turn conversations and nuance.',
  },
};

export function getTierBadge(level: 'level_0' | 'beginner' | 'intermediate' | 'advanced' | string) {
  const norm = level.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (norm === 'level0' || norm === 'level_0' || norm === 'foundation' || norm === 'foundations') {
    return {
      label: 'स्तर 0 • Foundations',
      classes: 'bg-tealbrand-100 text-tealbrand-700 border border-tealbrand-200',
    };
  }
  if (norm === 'intermediate' || norm === 'medium') {
    return {
      label: 'मध्यम • Intermediate',
      classes: 'bg-sunshine-200 text-ink-900 border border-sunshine-400',
    };
  }
  if (norm === 'advanced') {
    return {
      label: 'उन्नत • Advanced',
      classes: 'bg-lavender-100 text-cobalt-700 border border-lavender-300',
    };
  }
  return {
    label: 'शुरुआती • Beginner',
    classes: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
  };
}

export function TierBadge({
  level,
  className = '',
}: {
  level: 'beginner' | 'intermediate' | 'advanced' | string;
  className?: string;
}) {
  const badge = getTierBadge(level);
  return (
    <span
      className={`inline-flex items-center text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${badge.classes} ${className}`}
    >
      {badge.label}
    </span>
  );
}
