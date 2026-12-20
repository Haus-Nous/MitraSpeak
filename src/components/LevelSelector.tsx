'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { ProficiencyTier, PROFICIENCY_TIERS } from '@/lib/curriculum';

interface LevelSelectorProps {
  selectedLevel?: ProficiencyTier;
  selectedTier?: ProficiencyTier;
  onSelectLevel?: (level: ProficiencyTier) => void;
  onSelectTier?: (tier: ProficiencyTier) => void;
  showAllOption?: boolean;
  className?: string;
}

export default function LevelSelector({
  selectedLevel,
  selectedTier,
  onSelectLevel,
  onSelectTier,
  showAllOption = true,
  className = '',
}: LevelSelectorProps) {
  const currentLevel = selectedLevel || selectedTier || 'all';
  const handleSelect = onSelectLevel || onSelectTier || (() => {});
  const tiers: Array<{ id: ProficiencyTier; label: string; hindi: string; iconEmoji: string; activeClass: string }> = [
    ...(showAllOption
      ? [
          {
            id: 'all' as ProficiencyTier,
            label: 'All Levels',
            hindi: 'सभी स्तर',
            iconEmoji: '📚',
            activeClass: 'bg-ink-900 text-white shadow-tactile border-ink-900',
          },
        ]
      : []),
    {
      id: 'level_0',
      label: 'Level 0: Foundations',
      hindi: 'बुनियादी (Level 0)',
      iconEmoji: '🌱',
      activeClass: 'bg-tealbrand-500 text-white shadow-tactile border-ink-900/15',
    },
    {
      id: 'beginner',
      label: 'Level 1: Beginner',
      hindi: 'शुरुआती स्तर',
      iconEmoji: '🟢',
      activeClass: 'bg-emerald-500 text-white shadow-tactile border-ink-900/15',
    },
    {
      id: 'intermediate',
      label: 'Level 2: Intermediate',
      hindi: 'मध्यम स्तर',
      iconEmoji: '🟡',
      activeClass: 'bg-sunshine-400 text-ink-900 shadow-tactile border-ink-900/20',
    },
    {
      id: 'advanced',
      label: 'Level 3: Advanced',
      hindi: 'उन्नत स्तर',
      iconEmoji: '🟣',
      activeClass: 'bg-cobalt-500 text-white shadow-tactile border-ink-900/15',
    },
  ];

  const currentMetadata = currentLevel !== 'all' ? PROFICIENCY_TIERS[currentLevel] : null;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap items-center gap-2.5 p-2 bg-white rounded-[24px] border-2 border-ink-900/10 shadow-sm">
        {tiers.map((tier) => {
          const isSelected = currentLevel === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => handleSelect(tier.id)}
              className={`!min-h-[48px] flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-full font-black text-xs sm:text-sm transition-all border-2 ${
                isSelected
                  ? tier.activeClass
                  : 'bg-cream-50 text-ink-900/80 border-transparent hover:bg-cream-200'
              }`}
            >
              <span>{tier.iconEmoji}</span>
              <span className="whitespace-nowrap">{tier.hindi}</span>
              <span className="hidden md:inline text-[11px] opacity-80">({tier.label})</span>
            </button>
          );
        })}
      </div>

      {currentMetadata && (
        <div
          className={`px-4 py-3 rounded-2xl border-2 text-sm flex items-center justify-between gap-3 ${currentMetadata.colorScheme.bg} ${currentMetadata.colorScheme.border} ${currentMetadata.colorScheme.text}`}
        >
          <div className="flex items-center gap-2 font-bold">
            <Sparkles className="w-4 h-4 flex-shrink-0" />
            <span>
              <strong>{currentMetadata.titleHindi} ({currentMetadata.title}):</strong> {currentMetadata.taglineHindi}
            </span>
          </div>
          <span className="hidden sm:inline text-xs font-black uppercase px-3 py-1 rounded-full bg-white/80 text-ink-900">
            Curated Tier
          </span>
        </div>
      )}
    </div>
  );
}
