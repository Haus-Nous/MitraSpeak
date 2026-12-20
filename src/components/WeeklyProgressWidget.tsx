'use client';

import React, { useState } from 'react';
import { Sparkles, TrendingUp, Calendar, Volume2 } from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import { WordOfDayBirdBadge } from '@/components/PlayfulIllustrations';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

interface WeeklyProgressWidgetProps {
  streakCount?: number;
  todayMinutes?: number;
  dailyGoalMinutes?: number;
  totalPoints?: number;
}

const DAILY_WORDS = [
  {
    number: '#236',
    word: 'Polite',
    phonetic: '[puh-LYT] adj.',
    hindi: 'विनम्र / सभ्य',
    definition: 'Speaking and acting gently with respect for others, especially elders and neighbors.',
    example: 'Being polite makes every conversation warm.',
  },
  {
    number: '#237',
    word: 'Fresh',
    phonetic: '[fresh] adj.',
    hindi: 'ताज़ा',
    definition: 'Newly picked, clean, and crisp — great for fruits, vegetables, and morning air.',
    example: 'Bhaiya, please give me fresh coriander.',
  },
  {
    number: '#238',
    word: 'Grateful',
    phonetic: '[GRAYT-ful] adj.',
    hindi: 'आभारी / धन्यवाद देने वाला',
    definition: 'Feeling warm thanks and appreciation for someone’s help or kindness.',
    example: 'I am so grateful for your kind help today.',
  },
];

export default function WeeklyProgressWidget({
  streakCount = 7,
  todayMinutes = 12,
  dailyGoalMinutes = 15,
}: WeeklyProgressWidgetProps) {
  const { highContrast } = useAccessibility();
  const [chartTab, setChartTab] = useState<'dots' | 'bars'>('dots');
  const [wordIdx, setWordIdx] = useState(0);

  const currentWord = DAILY_WORDS[wordIdx % DAILY_WORDS.length];

  // Template 1 circle matrix data (Mon-Sun, 5 circles per day = 5 min blocks)
  const daysDots = [
    { day: 'Mon', date: '11', filled: 4, isToday: false },
    { day: 'Tue', date: '12', filled: 3, isToday: false },
    { day: 'Wed', date: '13', filled: 2, isToday: false },
    { day: 'Thu', date: '14', filled: 4, isToday: false },
    { day: 'Fri', date: '15', filled: Math.min(5, Math.max(3, Math.round((todayMinutes / dailyGoalMinutes) * 5))), isToday: true },
    { day: 'Sat', date: '16', filled: streakCount >= 6 ? 3 : 1, isToday: false },
    { day: 'Sun', date: '17', filled: streakCount >= 7 ? 2 : 0, isToday: false },
  ];

  // Template 2 striped bar chart data
  const barDays = [
    { day: 'Sun', height: 54, mins: 12, peak: false },
    { day: 'Mon', height: 64, mins: 15, peak: false },
    { day: 'Tue', height: 92, mins: 24, peak: true },
    { day: 'Wed', height: 50, mins: 11, peak: false },
    { day: 'Thu', height: 68, mins: 16, peak: false },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left 7 Cols: Week Progress Dot Grid + Striped Bar Chart Toggle (Templates 1 & 2) */}
      <div
        className={`lg:col-span-7 p-6 sm:p-7 rounded-[28px] border-2 transition-all flex flex-col justify-between ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-white border-ink-900/10 shadow-card text-ink-900'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-lavender-100 text-cobalt-700">
              <Calendar className="w-3.5 h-3.5" />
              <span>Week Progress • साप्ताहिक अभ्यास</span>
            </span>
            <h3 className="text-2xl font-black mt-2">
              {chartTab === 'dots' ? 'Weekly Practice Bubbles' : 'Daily Focus Rhythm'}
            </h3>
          </div>

          {/* Template 2 Style Pill Tabs */}
          <div className="flex items-center gap-2 bg-cream-100 p-1.5 rounded-full border border-ink-900/10">
            <button
              type="button"
              onClick={() => setChartTab('dots')}
              className={`!min-h-[42px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all ${
                chartTab === 'dots'
                  ? 'bg-ink-900 text-white shadow-sm'
                  : 'text-ink-900/70 hover:text-ink-900'
              }`}
            >
              Dot Grid
            </button>
            <button
              type="button"
              onClick={() => setChartTab('bars')}
              className={`!min-h-[42px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all ${
                chartTab === 'bars'
                  ? 'bg-coral-500 text-white shadow-sm'
                  : 'text-ink-900/70 hover:text-ink-900'
              }`}
            >
              Focus Bars
            </button>
          </div>
        </div>

        {chartTab === 'dots' ? (
          /* Template 1: Mon-Sun Circle Dot Matrix */
          <div className="py-2">
            <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end">
              {daysDots.map((col) => (
                <div key={col.day} className="flex flex-col items-center gap-2">
                  <div className="flex flex-col-reverse gap-1.5 sm:gap-2">
                    {[1, 2, 3, 4, 5].map((dotLevel) => {
                      const isFilled = dotLevel <= col.filled;
                      return (
                        <div
                          key={dotLevel}
                          className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full transition-all border ${
                            isFilled
                              ? col.isToday
                                ? 'bg-sunshine-400 border-sunshine-500 shadow-sm scale-105'
                                : 'bg-cobalt-500/85 border-cobalt-600/30'
                              : highContrast
                              ? 'bg-slate-800 border-slate-600'
                              : 'bg-stripe-lavender border-lavender-300/60'
                          }`}
                          title={`${col.day}: ${col.filled * 3} mins`}
                        />
                      );
                    })}
                  </div>
                  <div className="text-center pt-1">
                    <div
                      className={`text-xs font-black ${
                        col.isToday ? 'text-coral-600' : 'opacity-70'
                      }`}
                    >
                      {col.day}
                    </div>
                    <div className="text-[11px] font-bold opacity-50">{col.date}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-ink-900/10 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-sunshine-400 inline-block" /> आज का अभ्यास (Today)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-cobalt-500/85 inline-block" /> पूरा हुआ (Done)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-stripe-lavender inline-block border border-lavender-300" /> लक्ष्य (Goal)
                </span>
              </div>
              <span className="text-cobalt-600 font-black">
                {todayMinutes}/{dailyGoalMinutes} min today
              </span>
            </div>
          </div>
        ) : (
          /* Template 2: Warm Peach Card with Diagonal-Striped & Solid Terracotta Rounded Bars */
          <div
            className={`p-5 rounded-3xl border ${
              highContrast
                ? 'bg-slate-800 border-amber-400'
                : 'bg-[#FFF3EC] border-[#F8D8C6]'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-base font-black text-ink-900 dark:text-white">
                  Daily Speaking Rhythm
                </p>
                <p className="text-xs font-bold text-[#B8522E]">
                  Avg {Math.max(12, todayMinutes)} mins per day • रोज़ाना अभ्यास
                </p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-ink-900 text-white flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-5 gap-3 sm:gap-5 items-end h-44 pt-2 px-2">
              {barDays.map((b) => (
                <div key={b.day} className="flex flex-col items-center justify-end h-full gap-2">
                  <div
                    className={`w-full max-w-[48px] rounded-full transition-all duration-500 ${
                      b.peak
                        ? 'bg-[#B8522E] shadow-md'
                        : 'bg-stripe-terracotta border border-[#E7A286]'
                    }`}
                    style={{ height: `${b.height}%` }}
                    title={`${b.day}: ${b.mins} mins`}
                  />
                  <span className={`text-xs font-black ${b.peak ? 'text-[#B8522E]' : 'text-ink-900/70'}`}>
                    {b.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right 5 Cols: Template 3 Vibrant Electric Cobalt "Word of the Day" Card */}
      <div
        className={`lg:col-span-5 rounded-[28px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-2 ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-cobalt-500 text-white border-cobalt-600 shadow-tactile-lg'
        }`}
      >
        <div className="flex items-center justify-between gap-2 relative z-10">
          <span className="px-4 py-1.5 rounded-full bg-coral-500 text-white font-black text-xs tracking-wider uppercase shadow-sm -rotate-2 inline-block">
            WORD OF THE DAY
          </span>
          <span className="px-3 py-1 rounded-full bg-[#74B74E] text-white font-black text-xs shadow-sm rotate-3">
            {currentWord.number}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 my-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-3xl sm:text-4xl font-black tracking-tight">{currentWord.word}</h3>
            </div>
            <p className="text-xs font-mono text-cobalt-100">{currentWord.phonetic}</p>
            <p className="text-base font-black text-sunshine-300">{currentWord.hindi}</p>
          </div>
          <WordOfDayBirdBadge className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 animate-float-slow" />
        </div>

        <div className="space-y-4 relative z-10">
          <p className="text-sm text-white/95 font-medium leading-relaxed">
            {currentWord.definition}
            <span className="block mt-1 text-sunshine-200 font-bold italic">
              &ldquo;{currentWord.example}&rdquo;
            </span>
          </p>

          <div className="flex items-center justify-between gap-3 pt-1">
            <SpeechPlayer
              text={`${currentWord.word}. ${currentWord.example}`}
              label="सुनें • Listen"
              lang="en-IN"
              className="!bg-white !text-ink-900 hover:!bg-cream-100 !rounded-full !font-black !text-sm !px-5"
            />
            <button
              type="button"
              onClick={() => setWordIdx((prev) => (prev + 1) % DAILY_WORDS.length)}
              className="px-6 py-3 rounded-full bg-sunshine-400 hover:bg-sunshine-300 text-ink-900 font-black text-sm shadow-tactile active:translate-y-0.5 transition-all"
            >
              NEXT WORD →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
