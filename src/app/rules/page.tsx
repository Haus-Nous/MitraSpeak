'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Sparkles,
  ShieldCheck,
  Search,
  ArrowRight,
  Layers,
} from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import { GOLDEN_RULES, GRAMMAR_STAGES } from '@/lib/golden-rules-curriculum';

const STAGE_ACCENTS = [
  'bg-tealbrand-500 text-white border-tealbrand-600',
  'bg-cobalt-500 text-white border-cobalt-600',
  'bg-sunshine-400 text-ink-900 border-ink-900/20',
  'bg-coral-500 text-white border-coral-600',
  'bg-emerald-500 text-white border-emerald-600',
  'bg-lavender-500 text-white border-lavender-500',
];

export default function RulesListPage() {
  const { highContrast } = useAccessibility();
  const [selectedStage, setSelectedStage] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRules = GOLDEN_RULES.filter((rule) => {
    const matchesStage = selectedStage === 'all' || rule.stageNumber === selectedStage;
    const matchesSearch =
      rule.titleEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.titleHindi.includes(searchQuery) ||
      rule.explanationHindi.includes(searchQuery);
    return matchesStage && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <SectionSubNav section="learn" />
      {/* Vibrant Header Banner */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-ink-900 text-sunshine-300 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rapidex &amp; Wren-Martin Golden Rules</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              अंग्रेजी के 22 सुनहरे नियम
            </h1>
            <p className="text-base sm:text-lg opacity-85 font-bold max-w-2xl">
              शुरुआती से उन्नत व्याकरण: 5 साल के बच्चे की तरह आसान भाषा, जादुई फॉर्मूले और बोलचाल में उनके फायदे।
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-4 rounded-[24px] border-2 border-ink-900 shrink-0 shadow-tactile">
            <div className="w-12 h-12 rounded-2xl bg-cobalt-500 text-white flex items-center justify-center font-black text-xl">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-ink-900">22 Rules</div>
              <div className="text-xs font-black uppercase tracking-wider text-ink-900/60">6 चरण (Stages)</div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-6 relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-ink-900/50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="नियम खोजें (जैसे: Noun, Articles, Did, Tenses, Modals)..."
            className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-ink-900 bg-white text-ink-900 text-base sm:text-lg font-bold placeholder:text-ink-900/45 focus:outline-none focus:ring-4 focus:ring-cobalt-300"
          />
        </div>
      </div>

      {/* Stage Filter Buttons */}
      <div className="space-y-2.5">
        <p className="text-xs font-black uppercase tracking-wider opacity-65 px-1">
          चरण चुनें (Select Stage):
        </p>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setSelectedStage('all')}
            className={`min-h-[56px] px-5 py-3 rounded-full font-black text-sm flex items-center gap-2 transition-all border-2 ${
              selectedStage === 'all'
                ? 'bg-ink-900 text-white border-ink-900 shadow-tactile'
                : 'bg-white border-ink-900/15 text-ink-900 hover:bg-cream-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>सभी 22 नियम (All Rules)</span>
          </button>

          {GRAMMAR_STAGES.map((stg, idx) => {
            const activeStyle = STAGE_ACCENTS[idx % STAGE_ACCENTS.length];
            return (
              <button
                key={stg.stageNumber}
                onClick={() => setSelectedStage(stg.stageNumber)}
                className={`min-h-[56px] px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex flex-col items-start justify-center transition-all border-2 ${
                  selectedStage === stg.stageNumber
                    ? `${activeStyle} shadow-tactile`
                    : 'bg-white border-ink-900/15 text-ink-900 hover:bg-sunshine-50'
                }`}
              >
                <span className="font-black">Stage {stg.stageNumber}: {stg.titleEnglish}</span>
                <span className="text-[11px] opacity-85 font-bold">{stg.titleHindi}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rules List */}
      <div className="space-y-5">
        {filteredRules.map((rule) => (
          <div
            key={rule.id}
            className={`p-6 sm:p-7 rounded-[32px] border-2 transition-all space-y-4 ${
              highContrast
                ? 'bg-slate-900 border-emerald-400 text-white'
                : 'bg-white border-ink-900/15 shadow-card hover:border-cobalt-400'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-sunshine-400 text-ink-900 border-2 border-ink-900 font-black text-base flex items-center justify-center shadow-sm">
                  {rule.number}
                </span>
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-coral-600">
                    Stage {rule.stageNumber}: {rule.stageName}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black">{rule.titleEnglish}</h3>
                </div>
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-lavender-100 text-cobalt-700 border border-lavender-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cobalt-600" />
                {rule.referenceBook}
              </span>
            </div>

            <p className="text-base sm:text-lg font-extrabold text-tealbrand-700">
              {rule.titleHindi}
            </p>

            <div className="bg-blush-100 p-4 rounded-2xl border-2 border-blush-200 text-sm sm:text-base text-ink-900 font-bold">
              <span className="font-black text-coral-600">🧸 5 साल के बच्चे की तरह समझें: </span>
              {rule.childAnalogyHindi}
            </div>

            <div className="bg-ink-900 text-sunshine-300 p-4 rounded-2xl font-mono text-sm sm:text-base font-black overflow-x-auto">
              💡 {rule.visualFormula}
            </div>

            <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t-2 border-cream-200">
              <SpeechPlayer
                text={rule.aartiDidiAudioSpeech}
                lang="hi-IN"
                label="आरती दीदी से नियम सुनें (Listen)"
                className="min-h-[56px] !text-sm !px-5 !py-3 !bg-lavender-100 !text-cobalt-700 hover:!bg-lavender-200 !border-lavender-300"
              />

              <Link
                href="/grammar"
                className="min-h-[56px] px-6 py-3.5 bg-cobalt-500 hover:bg-cobalt-600 text-white font-black text-sm rounded-full flex items-center justify-center gap-2 shadow-tactile transition-all shrink-0"
              >
                <span>इस नियम का अभ्यास करें &bull; Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
