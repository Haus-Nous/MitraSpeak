'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  MessageCircle,
  CheckCircle,
  XCircle,
  BookMarked,
  BookmarkCheck,
  ArrowRight,
  RotateCcw,
  Award,
  ChevronRight,
} from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import LevelSelector from '@/components/LevelSelector';
import { getTierBadge, ProficiencyTier } from '@/lib/curriculum';
import {
  IDIOMS_AND_PHRASES,
  GRAMMAR_TOPICS,
  CONVERSATION_TEMPLATES,
  REPEAT_DRILLS,
  evaluateRepeatAttempt,
} from '@/lib/learning-hub';

export default function LearnHubPage() {
  const { highContrast } = useAccessibility();

  const [activeTab, setActiveTab] = useState<'idioms' | 'grammar' | 'templates' | 'repeat'>('idioms');
  const [selectedLevel, setSelectedLevel] = useState<ProficiencyTier>('all');

  const [selectedIdiomCategory, setSelectedIdiomCategory] = useState<string>('All');
  const [savedIdioms, setSavedIdioms] = useState<Record<string, boolean>>({});

  const [selectedGrammarId, setSelectedGrammarId] = useState<string>(GRAMMAR_TOPICS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, { selected: number; submitted: boolean }>>({});

  const [drillIdx, setDrillIdx] = useState(0);
  const [repeatAttempt, setRepeatAttempt] = useState('');
  const [repeatResult, setRepeatResult] = useState<any | null>(null);
  const [isEvaluatingRepeat, setIsEvaluatingRepeat] = useState(false);

  const [templateIdx, setTemplateIdx] = useState(0);

  const handleBookmark = async (word: string, hindiMeaning: string, phonetic?: string) => {
    try {
      const res = await fetch('/api/vocabulary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          word,
          hindiMeaning,
          phonetic: phonetic || undefined,
          category: 'Idioms & Phrases',
        }),
      });

      if (res.ok) {
        setSavedIdioms((prev) => ({ ...prev, [word]: true }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleQuizAnswer = async (topicId: string, optionIndex: number, correctIndex: number) => {
    const isCorrect = optionIndex === correctIndex;
    setQuizAnswers((prev) => ({
      ...prev,
      [topicId]: { selected: optionIndex, submitted: true },
    }));

    try {
      await fetch('/api/learn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit_quiz',
          topicId,
          isCorrect,
        }),
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleEvaluateRepeat = async (spokenText?: string) => {
    const text = (spokenText || repeatAttempt).trim();
    if (!text) return;

    setIsEvaluatingRepeat(true);
    try {
      const res = await fetch('/api/learn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_repeat',
          targetEnglish: currentDrill.targetEnglish,
          userSpoken: text,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRepeatResult(data.evaluation);
      } else {
        setRepeatResult(evaluateRepeatAttempt(currentDrill.targetEnglish, text));
      }
    } catch (e) {
      setRepeatResult(evaluateRepeatAttempt(currentDrill.targetEnglish, text));
    } finally {
      setIsEvaluatingRepeat(false);
    }
  };

  const levelFilteredIdioms = IDIOMS_AND_PHRASES.filter(
    (i) => selectedLevel === 'all' || i.level.toLowerCase() === selectedLevel
  );
  const filteredIdioms =
    selectedIdiomCategory === 'All'
      ? levelFilteredIdioms
      : levelFilteredIdioms.filter((i) => i.category === selectedIdiomCategory);

  const levelFilteredGrammar = GRAMMAR_TOPICS.filter(
    (g) => selectedLevel === 'all' || g.level.toLowerCase() === selectedLevel
  );
  const selectedGrammarTopic =
    levelFilteredGrammar.find((g) => g.id === selectedGrammarId) ||
    levelFilteredGrammar[0] ||
    GRAMMAR_TOPICS[0];

  const levelFilteredTemplates = CONVERSATION_TEMPLATES.filter(
    (t) => selectedLevel === 'all' || t.level.toLowerCase() === selectedLevel
  );
  const activeTemplates = levelFilteredTemplates.length > 0 ? levelFilteredTemplates : CONVERSATION_TEMPLATES;
  const currentTemplate = activeTemplates[templateIdx] || activeTemplates[0];

  const levelFilteredDrills = REPEAT_DRILLS.filter(
    (d) => selectedLevel === 'all' || d.level.toLowerCase() === selectedLevel
  );
  const activeDrills = levelFilteredDrills.length > 0 ? levelFilteredDrills : REPEAT_DRILLS;
  const currentDrill = activeDrills[drillIdx] || activeDrills[0];

  return (
    <div className="space-y-8 py-2 max-w-5xl mx-auto">
      <SectionSubNav section="learn" />
      {/* Top Header */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-lavender-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-sunshine-400 text-ink-900 border-2 border-ink-900 flex items-center justify-center font-black text-2xl shadow-tactile shrink-0">
              दीदी
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-0.5 rounded-full text-xs font-black bg-ink-900 text-sunshine-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Conversation Learning Hub &bull; सीखने का खजाना</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Idioms, Phrases &amp; Practical Grammar
              </h1>
              <p className="text-base text-white/95 font-semibold">
                आरती दीदी के साथ सीखें रोज़मर्रा के मुहावरे, सरल व्याकरण और बातचीत के तैयार वाक्य!
              </p>
            </div>
          </div>

          <SpeechPlayer
            text="नमस्ते जी! यहाँ हम सीखेंगे रोज़मर्रा की बातचीत को आसान बनाने वाले मुहावरे, सरल नियम और रेडीमेड वाक्य। चलिए मिलकर अभ्यास करते हैं।"
            label="दीदी से सुनें (Hindi)"
            lang="hi-IN"
            femaleVoice={true}
            className="!bg-white !text-ink-900 hover:!bg-sunshine-200 !text-sm shrink-0"
          />
        </div>

        {/* Tabs */}
        <div className="mt-6 pt-5 border-t border-white/25 flex flex-wrap gap-2.5">
          {[
            { id: 'idioms', label: '🌟 मुहावरे & फ्रेजेस', icon: Sparkles },
            { id: 'grammar', label: '📘 सरल व्याकरण', icon: BookOpen },
            { id: 'templates', label: '🗣️ बातचीत के वाक्य', icon: MessageCircle },
            { id: 'repeat', label: '🔁 सुनो और दोहराओ', icon: RotateCcw },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`!min-h-[48px] px-5 py-2 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
                  isActive
                    ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                    : 'bg-white/20 text-white border-white/25 hover:bg-white/30'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Level Selector */}
      <div className="space-y-2">
        <label className="text-base sm:text-lg font-black">
          कठिनाई स्तर चुनें &bull; Filter Learning Content by Level:
        </label>
        <LevelSelector
          selectedLevel={selectedLevel}
          onSelectLevel={setSelectedLevel}
          showAllOption={true}
        />
      </div>

      {/* TAB 1: IDIOMS */}
      {activeTab === 'idioms' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider opacity-65 mr-2">
              श्रेणी (Category):
            </span>
            {['All', 'Everyday', 'Health', 'Polite', 'Work & School', 'Emotions'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedIdiomCategory(cat)}
                className={`!min-h-[42px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all border-2 ${
                  selectedIdiomCategory === cat
                    ? 'bg-ink-900 text-white border-ink-900 shadow-sm'
                    : 'bg-white text-ink-900 border-ink-900/15 hover:bg-sunshine-100'
                }`}
              >
                {cat === 'All' ? 'सभी मुहावरे (All)' : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredIdioms.map((item) => {
              const isSaved = savedIdioms[item.phrase];
              return (
                <div
                  key={item.id}
                  className="p-6 rounded-[28px] border-2 bg-white border-ink-900/15 shadow-card flex flex-col justify-between space-y-4 hover:-translate-y-0.5 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${getTierBadge(item.level).classes}`}>
                          {getTierBadge(item.level).label}
                        </span>
                        <span className="px-3 py-0.5 rounded-full text-xs font-black bg-cream-200 text-ink-900">
                          {item.category}
                        </span>
                      </div>
                      <SpeechPlayer
                        text={item.exampleEnglish}
                        label="आवाज़ सुनें"
                        lang="en-IN"
                        femaleVoice={true}
                        className="!px-3 !py-1 !text-xs !min-h-[38px]"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-black">&ldquo;{item.phrase}&rdquo;</h3>
                      <p className="text-sm font-extrabold text-tealbrand-700 mt-0.5">{item.meaningHindi}</p>
                      <p className="text-xs opacity-60 mt-0.5 font-mono font-bold">उच्चारण: {item.phoneticHindi}</p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-sunshine-100 border-2 border-sunshine-300 space-y-1 text-sm">
                      <p className="font-black">🇬🇧 {item.exampleEnglish}</p>
                      <p className="font-bold opacity-80">🇮🇳 {item.exampleHindi}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t-2 border-cream-200 flex items-center justify-between">
                    <span className="text-xs opacity-65 font-bold">Meaning: {item.meaningEnglish}</span>

                    <button
                      onClick={() => handleBookmark(item.phrase, item.meaningHindi, item.phoneticHindi)}
                      disabled={isSaved}
                      className={`!min-h-[40px] px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-colors ${
                        isSaved
                          ? 'bg-emerald-500 text-white'
                          : 'bg-lavender-100 text-cobalt-700 hover:bg-lavender-200 border border-lavender-300'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="w-3.5 h-3.5" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <BookMarked className="w-3.5 h-3.5" />
                          <span>सहेजें (Save)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: GRAMMAR */}
      {activeTab === 'grammar' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-2.5 lg:col-span-1">
            <span className="text-xs font-black uppercase tracking-wider opacity-60 pl-1">
              व्याकरण के विषय ({levelFilteredGrammar.length} Lessons):
            </span>
            <div className="space-y-2">
              {levelFilteredGrammar.map((topic, i) => {
                const tier = getTierBadge(topic.level);
                return (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedGrammarId(topic.id)}
                    className={`w-full p-4 rounded-2xl text-left border-2 transition-all flex items-center justify-between ${
                      selectedGrammarId === topic.id
                        ? 'bg-sunshine-100 border-ink-900 shadow-tactile'
                        : 'bg-white border-ink-900/10 hover:bg-cream-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${tier.classes}`}>
                          {tier.label}
                        </span>
                        <span className="text-xs font-black text-cobalt-600">नियम {i + 1}</span>
                      </div>
                      <h4 className="font-black text-base leading-snug">{topic.titleHindi}</h4>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-50 shrink-0 ml-2" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-3 py-0.5 rounded-full text-xs font-black uppercase ${getTierBadge(selectedGrammarTopic.level).classes}`}>
                  {getTierBadge(selectedGrammarTopic.level).label}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-cream-200">
                  {selectedGrammarTopic.title}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">{selectedGrammarTopic.titleHindi}</h2>
              <p className="text-base opacity-80 font-semibold">{selectedGrammarTopic.ruleSummaryHindi}</p>
            </div>

            <div className="p-4 rounded-2xl bg-ink-900 text-sunshine-300 font-mono text-base font-black">
              💡 सरल फॉर्मूला: {selectedGrammarTopic.simpleFormula}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-blush-100 border-2 border-coral-300 space-y-1">
                <div className="flex items-center gap-1.5 text-coral-600 font-black text-xs uppercase">
                  <XCircle className="w-4 h-4" />
                  <span>गलत तरीका (Common Slip):</span>
                </div>
                <p className="font-black text-base">&ldquo;{selectedGrammarTopic.wrongExample}&rdquo;</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-700 font-black text-xs uppercase">
                  <CheckCircle className="w-4 h-4" />
                  <span>सही तरीका (Correct):</span>
                </div>
                <p className="font-black text-base">&ldquo;{selectedGrammarTopic.correctExample}&rdquo;</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-lavender-100 border-2 border-lavender-300 space-y-2 text-sm leading-relaxed">
              <p className="font-bold">
                <strong>आरती दीदी का स्पष्टीकरण:</strong> {selectedGrammarTopic.explanationHindi}
              </p>
              <p className="text-cobalt-700 font-bold italic">
                ✨ <strong>खास भारतीय टिप:</strong> {selectedGrammarTopic.practicalTipHindi}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sunshine-50 border-2 border-sunshine-400 space-y-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-coral-500" />
                <h4 className="font-black text-base">स्वयं परखें (Quick Check &amp; Earn +10 Points):</h4>
              </div>

              <p className="font-black text-base">{selectedGrammarTopic.quiz.questionHindi}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedGrammarTopic.quiz.options.map((opt, oIdx) => {
                  const state = quizAnswers[selectedGrammarTopic.id];
                  const isSelected = state?.selected === oIdx;
                  const isCorrect = oIdx === selectedGrammarTopic.quiz.correctIndex;

                  let btnStyle = 'bg-white border-ink-900/15 hover:bg-sunshine-100';
                  if (state?.submitted) {
                    if (isCorrect) btnStyle = 'bg-emerald-500 text-white border-emerald-600';
                    else if (isSelected) btnStyle = 'bg-coral-500 text-white border-coral-600';
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={state?.submitted}
                      onClick={() =>
                        handleQuizAnswer(selectedGrammarTopic.id, oIdx, selectedGrammarTopic.quiz.correctIndex)
                      }
                      className={`p-3.5 rounded-2xl border-2 font-black text-sm text-left transition-all ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizAnswers[selectedGrammarTopic.id]?.submitted && (
                <div className="p-3.5 rounded-2xl bg-white border-2 border-emerald-400 text-sm font-black text-emerald-900 animate-fadeIn">
                  {quizAnswers[selectedGrammarTopic.id].selected === selectedGrammarTopic.quiz.correctIndex
                    ? '🎉 बिल्कुल सही उत्तर! +10 Fluency Points जुड़ गए!'
                    : '❌ कोई बात नहीं! सही उत्तर है: ' +
                      selectedGrammarTopic.quiz.options[selectedGrammarTopic.quiz.correctIndex] +
                      ' — ' +
                      selectedGrammarTopic.quiz.explanationHindi}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TEMPLATES */}
      {activeTab === 'templates' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2.5">
            {activeTemplates.map((tmpl, idx) => (
              <button
                key={tmpl.id}
                onClick={() => setTemplateIdx(idx)}
                className={`!min-h-[44px] px-4 py-2 rounded-full font-black text-sm transition-all border-2 flex items-center gap-2 ${
                  templateIdx === idx
                    ? 'bg-ink-900 text-white border-ink-900 shadow-tactile'
                    : 'bg-white text-ink-900 border-ink-900/15 hover:bg-sunshine-100'
                }`}
              >
                <span>{tmpl.situationHindi}</span>
                <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded-full ${getTierBadge(tmpl.level).classes}`}>
                  {getTierBadge(tmpl.level).label.split('•')[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-3 py-0.5 rounded-full text-xs font-black uppercase ${getTierBadge(currentTemplate.level).classes}`}>
                  {getTierBadge(currentTemplate.level).label}
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                  दैनिक जीवन का प्रसंग (Daily Life Context)
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">{currentTemplate.situationHindi}</h2>
            </div>

            <div className="space-y-4">
              {currentTemplate.phrases.map((phrase, pIdx) => (
                <div key={pIdx} className="p-5 rounded-[24px] bg-cream-50 border-2 border-ink-900/10 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-lg sm:text-xl font-black leading-snug">&ldquo;{phrase.english}&rdquo;</p>
                    <SpeechPlayer
                      text={phrase.english}
                      label="आवाज़ सुनें"
                      lang="en-IN"
                      femaleVoice={true}
                      className="!px-3.5 !py-1.5 !text-xs !min-h-[40px] shrink-0"
                    />
                  </div>
                  <p className="text-base font-extrabold text-tealbrand-700">🇮🇳 {phrase.hindi}</p>
                  <p className="text-xs opacity-65 font-mono font-bold">उच्चारण: {phrase.phoneticHindi}</p>
                  {phrase.tipHindi && (
                    <p className="text-xs opacity-80 font-bold italic border-t-2 border-cream-200 pt-2">
                      💡 {phrase.tipHindi}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LISTEN & REPEAT */}
      {activeTab === 'repeat' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-cream-200 pb-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${getTierBadge(currentDrill.level).classes}`}>
                    {getTierBadge(currentDrill.level).label}
                  </span>
                  <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                    अभ्यास {drillIdx + 1} / {activeDrills.length} &bull; {currentDrill.categoryHindi}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black mt-0.5">
                  पहले दीदी को सुनें, फिर खुद दोहराएं (Listen &amp; Repeat)
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setDrillIdx((drillIdx - 1 + REPEAT_DRILLS.length) % REPEAT_DRILLS.length);
                    setRepeatAttempt('');
                    setRepeatResult(null);
                  }}
                  className="!min-h-[42px] px-4 py-1.5 rounded-full bg-cream-100 border-2 border-ink-900/15 text-sm font-black"
                >
                  पिछला
                </button>
                <button
                  onClick={() => {
                    setDrillIdx((drillIdx + 1) % REPEAT_DRILLS.length);
                    setRepeatAttempt('');
                    setRepeatResult(null);
                  }}
                  className="!min-h-[42px] px-4 py-1.5 rounded-full bg-cream-100 border-2 border-ink-900/15 text-sm font-black"
                >
                  अगला
                </button>
              </div>
            </div>

            <div className="p-6 rounded-[24px] border-2 bg-sunshine-100 border-sunshine-400 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wide text-tealbrand-700">
                    आरती दीदी का वाक्य (Listen to Coach):
                  </span>
                  <p className="text-2xl sm:text-3xl font-black leading-snug">&ldquo;{currentDrill.targetEnglish}&rdquo;</p>
                  <p className="text-base font-extrabold text-tealbrand-700">🇮🇳 {currentDrill.hindiMeaning}</p>
                  <p className="text-xs opacity-65 font-mono font-bold">उच्चारण: {currentDrill.phoneticHindi}</p>
                </div>

                <SpeechPlayer
                  text={currentDrill.targetEnglish}
                  label="दीदी से सुनें (Listen)"
                  lang="en-IN"
                  femaleVoice={true}
                  size="large"
                  className="shrink-0"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-cobalt-500 text-white flex items-center justify-center font-black text-sm">
                  2
                </span>
                <h3 className="text-lg font-black">अब आप माइक दबाकर इस वाक्य को दोहराएं:</h3>
              </div>

              <textarea
                rows={2}
                value={repeatAttempt}
                onChange={(e) => setRepeatAttempt(e.target.value)}
                placeholder="यहाँ दोहराकर बोलें या लिखें..."
                className="w-full p-4 rounded-2xl border-2 border-ink-900/15 bg-cream-50 text-lg font-bold focus:outline-none focus:ring-4 focus:border-cobalt-500 focus:ring-cobalt-100"
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <WhatsAppVoiceButton
                    onSpeechRecognized={(spoken) => {
                      setRepeatAttempt(spoken);
                      handleEvaluateRepeat(spoken);
                    }}
                    disabled={isEvaluatingRepeat}
                  />
                  <span className="text-sm font-black opacity-80">माइक दबाकर दोहराएं</span>
                </div>

                <button
                  onClick={() => handleEvaluateRepeat()}
                  disabled={isEvaluatingRepeat || !repeatAttempt.trim()}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
                    isEvaluatingRepeat || !repeatAttempt.trim()
                      ? 'opacity-40 cursor-not-allowed bg-cream-300'
                      : 'bg-cobalt-500 text-white hover:bg-cobalt-600 shadow-tactile'
                  }`}
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>{isEvaluatingRepeat ? 'परख रहे हैं...' : 'मेरा उच्चारण जाँचें'}</span>
                </button>
              </div>
            </div>

            {repeatResult && (
              <div
                className={`p-6 rounded-[24px] border-2 space-y-4 animate-fadeIn ${
                  repeatResult.isSuccess ? 'bg-emerald-50 border-emerald-400' : 'bg-sunshine-50 border-sunshine-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black ${
                        repeatResult.accuracy >= 85 ? 'bg-tealbrand-500' : 'bg-coral-500'
                      }`}
                    >
                      {repeatResult.accuracy}%
                    </div>
                    <div>
                      <h4 className="text-lg font-black">Clarity Score: {repeatResult.accuracy}% Match</h4>
                      <p className="text-sm font-bold opacity-85">{repeatResult.feedbackHindi}</p>
                    </div>
                  </div>

                  {repeatResult.isSuccess && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sunshine-400 font-black text-xs">
                      <Sparkles className="w-3.5 h-3.5" /> +15 Points
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {repeatResult.wordStatus.map((w: any, idx: number) => (
                    <span
                      key={idx}
                      className={`px-3.5 py-1 rounded-full text-sm font-black border ${
                        w.matched ? 'bg-emerald-100 text-emerald-900 border-emerald-400' : 'bg-blush-100 text-coral-600 border-coral-300'
                      }`}
                    >
                      {w.matched ? '✓' : '✗'} {w.word}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-ink-900/10">
                  <button
                    onClick={() => {
                      setRepeatResult(null);
                      setRepeatAttempt('');
                    }}
                    className="px-5 py-2.5 rounded-full bg-white border-2 border-ink-900/15 font-black text-sm"
                  >
                    दोबारा बोलें (Retry)
                  </button>

                  <button
                    onClick={() => {
                      setDrillIdx((drillIdx + 1) % REPEAT_DRILLS.length);
                      setRepeatAttempt('');
                      setRepeatResult(null);
                    }}
                    className="px-6 py-2.5 rounded-full bg-ink-900 text-white font-black text-sm flex items-center gap-2 hover:bg-cobalt-600"
                  >
                    <span>अगला वाक्य (Next Drill)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
