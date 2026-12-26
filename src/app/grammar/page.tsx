'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Sparkles,
  Award,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Volume2,
  ArrowRight,
  ShieldCheck,
  Compass,
  Check,
  Languages,
} from 'lucide-react';
import AartiDidiAvatar, { AvatarState } from '@/components/AartiDidiAvatar';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SpeechPlayer from '@/components/SpeechPlayer';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import {
  GOLDEN_RULES,
  GRAMMAR_STAGES,
  GoldenRule,
  RulePracticeQuestion,
} from '@/lib/golden-rules-curriculum';

export default function GoldenRulesGrammarPage() {
  const { highContrast } = useAccessibility();

  const [currentRuleIndex, setCurrentRuleIndex] = useState(0);
  const currentRule: GoldenRule = GOLDEN_RULES[currentRuleIndex] || GOLDEN_RULES[0];
  const currentStage =
    GRAMMAR_STAGES.find((s) => s.stageNumber === currentRule.stageNumber) || GRAMMAR_STAGES[0];

  const [activePillar, setActivePillar] = useState<'rule' | 'practice' | 'benefit'>('rule');

  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [avatarHindi, setAvatarHindi] = useState(
    'नमस्ते! आइए अंग्रेजी व्याकरण के 22 सुनहरे नियम सीखें, बिल्कुल शुरुआत से!'
  );
  const [avatarEnglish, setAvatarEnglish] = useState(
    'Welcome! Let us master the 22 Golden Rules of English grammar step by step.'
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const activeQuestion: RulePracticeQuestion =
    currentRule.practiceQuestions[currentQuestionIndex] || currentRule.practiceQuestions[0];
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [speechTranscript, setSpeechTranscript] = useState<string>('');
  const [evaluationResult, setEvaluationResult] = useState<{
    isCorrect: boolean;
    feedbackHindi: string;
    score: number;
  } | null>(null);
  const [completedRules, setCompletedRules] = useState<Record<string, boolean>>({});
  const [totalPoints, setTotalPoints] = useState(640);

  const autoAdvanceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);

  useEffect(() => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setSpeechTranscript('');
    setEvaluationResult(null);
    setIsAutoAdvancing(false);
    setActivePillar('rule');
    setAvatarState('speaking');
    setAvatarHindi(currentRule.explanationHindi);
    setAvatarEnglish(`Golden Rule #${currentRule.number}: ${currentRule.titleEnglish}`);
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
  }, [currentRuleIndex]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    };
  }, []);

  const handleNextRule = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    if (currentRuleIndex < GOLDEN_RULES.length - 1) {
      setCurrentRuleIndex((prev) => prev + 1);
    }
  };

  const handlePrevRule = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    if (currentRuleIndex > 0) {
      setCurrentRuleIndex((prev) => prev - 1);
    }
  };

  const handleEvaluatePractice = async (answerOrSpoken: string, isSpeech: boolean = false) => {
    if (isSpeech) {
      setSpeechTranscript(answerOrSpoken);
    } else {
      setSelectedAnswer(answerOrSpoken);
    }

    try {
      const res = await fetch('/api/grammar/rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_practice',
          ruleId: currentRule.id,
          questionId: activeQuestion.id,
          selectedAnswer: isSpeech ? null : answerOrSpoken,
          spokenTranscript: isSpeech ? answerOrSpoken : null,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setEvaluationResult({
          isCorrect: data.isCorrect,
          feedbackHindi: data.feedbackHindi,
          score: data.score,
        });

        if (data.isCorrect) {
          setAvatarState('cheering');
          setAvatarHindi(`शाबाश! नियम #${currentRule.number} आपको बहुत अच्छी तरह समझ आ गया है!`);
          setAvatarEnglish('Splendid! You have mastered this golden rule.');
          setTotalPoints((prev) => prev + 25);
          setCompletedRules((prev) => ({ ...prev, [currentRule.id]: true }));
          setIsAutoAdvancing(true);

          autoAdvanceTimerRef.current = setTimeout(() => {
            if (currentQuestionIndex < currentRule.practiceQuestions.length - 1) {
              setCurrentQuestionIndex((prev) => prev + 1);
              setSelectedAnswer(null);
              setSpeechTranscript('');
              setEvaluationResult(null);
              setIsAutoAdvancing(false);
              setAvatarState('idle');
            } else {
              setActivePillar('benefit');
              setIsAutoAdvancing(false);
              setAvatarState('cheering');
              setAvatarHindi(`बधाई हो! अब देखिए कि यह नियम रोज़मर्रा की बातचीत में कैसे मदद करेगा!`);
            }
          }, 2200);
        } else {
          setAvatarState('explaining');
          setAvatarHindi(data.feedbackHindi);
          setAvatarEnglish('Let us review the rule once again and try.');
        }
      }
    } catch (err) {
      console.warn('Practice eval failed:', err);
    }
  };

  return (
    <div
      className={`min-h-screen py-2 transition-colors ${
        highContrast ? 'bg-black text-white' : 'text-ink-900'
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        <SectionSubNav section="learn" />
        {/* Header Banner */}
        <div className="p-6 sm:p-8 rounded-[32px] bg-gradient-to-r from-coral-500 via-coral-500 to-sunshine-500 text-white border-2 border-ink-900/15 shadow-tactile-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-ink-900 text-sunshine-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Rapidex &amp; Wren-Martin Method
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-white/25 text-white">
                Rule {currentRule.number} of {GOLDEN_RULES.length}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-8 h-8 text-sunshine-300" />
              अंग्रेजी व्याकरण के 22 सुनहरे नियम
            </h1>
            <p className="text-sm sm:text-base text-white/95 font-semibold mt-1">
              5 साल के बच्चे की तरह बिल्कुल बुनियादी से सीखें — हर नियम, उसका रहस्य, अभ्यास, और बातचीत में फायदा!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white text-ink-900 px-5 py-3 rounded-[24px] border-2 border-ink-900 shadow-tactile shrink-0">
            <div className="p-2 bg-sunshine-400 rounded-xl text-ink-900">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs opacity-65 font-black uppercase">कुल अंक (Points)</p>
              <p className="text-xl font-black text-cobalt-600">{totalPoints} Pts</p>
            </div>
          </div>
        </div>

        {/* 6 Stages Stepper Navigation */}
        <div className="bg-white rounded-[28px] p-4 sm:p-5 border-2 border-ink-900/10 shadow-card">
          <p className="text-xs font-black uppercase tracking-wider opacity-65 mb-3 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-tealbrand-500" />
            6 आसान चरण (Learning Stages):
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {GRAMMAR_STAGES.map((stg) => {
              const isCurrentStage = stg.stageNumber === currentRule.stageNumber;
              const completedCount = stg.ruleIds.filter((id) => completedRules[id]).length;
              const isFullyCompleted = completedCount === stg.ruleIds.length;

              return (
                <button
                  key={stg.stageNumber}
                  onClick={() => {
                    const firstRuleInStageIndex = GOLDEN_RULES.findIndex(
                      (r) => r.stageNumber === stg.stageNumber
                    );
                    if (firstRuleInStageIndex !== -1) {
                      setCurrentRuleIndex(firstRuleInStageIndex);
                    }
                  }}
                  className={`p-3 rounded-2xl text-left border-2 transition-all relative overflow-hidden ${
                    isCurrentStage
                      ? 'border-ink-900 bg-sunshine-100 shadow-tactile'
                      : 'border-ink-900/10 hover:border-cobalt-400 bg-cream-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        isCurrentStage
                          ? 'bg-ink-900 text-sunshine-300'
                          : 'bg-lavender-100 text-cobalt-700'
                      }`}
                    >
                      Stage {stg.stageNumber}
                    </span>
                    {isFullyCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  <h4 className="text-xs font-black text-ink-900 truncate">{stg.titleEnglish}</h4>
                  <p className="text-[11px] opacity-70 font-bold truncate mt-0.5">{stg.titleHindi}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-[32px] p-6 border-2 border-ink-900/10 shadow-card space-y-6 lg:sticky lg:top-24">
            <div className="text-center">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-black bg-tealbrand-100 text-tealbrand-700 mb-3">
                👩‍🏫 आपकी गुरु: आरती दीदी
              </span>
              <div className="flex justify-center">
                <AartiDidiAvatar
                  state={avatarState}
                  messageHindi={avatarHindi}
                  messageEnglish={avatarEnglish}
                  size="medium"
                />
              </div>
            </div>

            <div className="bg-lavender-100 p-4 rounded-2xl border-2 border-lavender-300 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black text-cobalt-700 flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4" />
                  दीदी की आवाज़ में नियम सुनें:
                </p>
                <span className="text-[10px] uppercase font-black text-white bg-cobalt-500 px-2.5 py-0.5 rounded-full">
                  Indian Audio
                </span>
              </div>
              <p className="text-xs text-ink-900/80 font-semibold italic">
                &ldquo;{currentRule.aartiDidiAudioSpeech}&rdquo;
              </p>
              <SpeechPlayer
                text={currentRule.aartiDidiAudioSpeech}
                lang="hi-IN"
                label="नियम सुनें (Listen Rule)"
                className="w-full justify-center"
              />
            </div>

            <div className="space-y-2 pt-2 border-t-2 border-cream-200">
              <p className="text-xs font-black opacity-65">
                इस चरण के सुनहरे नियम ({currentStage.ruleIds.length}):
              </p>
              <div className="space-y-1.5">
                {currentStage.ruleIds.map((rid) => {
                  const ruleObj = GOLDEN_RULES.find((r) => r.id === rid);
                  if (!ruleObj) return null;
                  const isSelected = ruleObj.id === currentRule.id;
                  const isDone = completedRules[ruleObj.id];

                  return (
                    <button
                      key={ruleObj.id}
                      onClick={() => {
                        const idx = GOLDEN_RULES.findIndex((r) => r.id === ruleObj.id);
                        if (idx !== -1) setCurrentRuleIndex(idx);
                      }}
                      className={`!min-h-[44px] w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-left text-xs transition-all border-2 ${
                        isSelected
                          ? 'bg-ink-900 text-white border-ink-900 font-black shadow-sm'
                          : 'bg-cream-50 text-ink-900 border-transparent hover:bg-sunshine-100 font-bold'
                      }`}
                    >
                      <span className="truncate pr-2">
                        #{ruleObj.number}. {ruleObj.titleEnglish}
                      </span>
                      {isDone ? (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <span className="text-[10px] opacity-65 shrink-0">Rule {ruleObj.number}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-[32px] p-6 border-2 border-ink-900/10 shadow-card space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-full bg-sunshine-400 text-ink-900 border-2 border-ink-900 font-black text-sm flex items-center justify-center">
                    {currentRule.number}
                  </span>
                  <span className="text-xs font-black uppercase tracking-wider opacity-65">
                    {currentRule.stageName} &bull; Rule {currentRule.number}
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-black bg-lavender-100 text-cobalt-700 border border-lavender-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cobalt-600" />
                  संदर्भ: {currentRule.referenceBook}
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-black">{currentRule.titleEnglish}</h2>
                <p className="text-base sm:text-lg font-extrabold text-tealbrand-700 mt-1">
                  {currentRule.titleHindi}
                </p>
              </div>

              {/* 3 Pillars Pill Tabs */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t-2 border-cream-200">
                <button
                  onClick={() => setActivePillar('rule')}
                  className={`!min-h-[46px] px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
                    activePillar === 'rule'
                      ? 'bg-ink-900 text-white border-ink-900 shadow-tactile'
                      : 'bg-cream-50 text-ink-900/70 border-transparent hover:bg-cream-200'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  1. सुनहरा नियम (The Rule)
                </button>
                <button
                  onClick={() => setActivePillar('practice')}
                  className={`!min-h-[46px] px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
                    activePillar === 'practice'
                      ? 'bg-cobalt-500 text-white border-cobalt-600 shadow-tactile'
                      : 'bg-cream-50 text-ink-900/70 border-transparent hover:bg-cream-200'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  2. हाथों-हाथ अभ्यास (Practice)
                </button>
                <button
                  onClick={() => setActivePillar('benefit')}
                  className={`!min-h-[46px] px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all flex items-center gap-2 border-2 ${
                    activePillar === 'benefit'
                      ? 'bg-tealbrand-500 text-white border-tealbrand-600 shadow-tactile'
                      : 'bg-cream-50 text-ink-900/70 border-transparent hover:bg-cream-200'
                  }`}
                >
                  <Languages className="w-4 h-4" />
                  3. बातचीत में फायदा (Daily English)
                </button>
              </div>
            </div>

            {/* TAB 1: THE RULE */}
            {activePillar === 'rule' && (
              <div className="space-y-6">
                <div className="bg-sunshine-100 rounded-[28px] p-6 border-2 border-sunshine-400 space-y-3">
                  <div className="flex items-center gap-2 text-ink-900 font-black text-sm">
                    <span className="text-xl">🧸</span> 5 साल के बच्चे की तरह समझें:
                  </div>
                  <p className="text-base font-bold leading-relaxed">
                    {currentRule.childAnalogyHindi}
                  </p>
                  <p className="text-sm font-semibold pt-2 border-t-2 border-sunshine-300">
                    <strong>नियम का सार:</strong> {currentRule.explanationHindi}
                  </p>
                </div>

                <div className="bg-ink-900 text-white rounded-[28px] p-6 shadow-tactile-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-sunshine-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      Rapidex जादुई फॉर्मूला (Magic Formula)
                    </span>
                    <span className="text-xs text-white/60 font-mono">Formula #{currentRule.number}</span>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/15 font-mono text-base sm:text-lg text-sunshine-300 font-black overflow-x-auto">
                    {currentRule.visualFormula}
                  </div>
                  <p className="text-xs sm:text-sm text-white/85 font-semibold">
                    💡 <strong>हिंदी में सूत्र:</strong> {currentRule.visualFormulaHindi}
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-6 border-2 border-ink-900/10 shadow-card space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-wider opacity-70 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-coral-500" />
                    गलत आदत से बचें (Common Indian Mistake vs Correct English):
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blush-100 p-4 rounded-2xl border-2 border-coral-300 space-y-2">
                      <div className="flex items-center gap-2 text-coral-600 font-black text-xs uppercase">
                        <XCircle className="w-4 h-4" /> ❌ ऐसे कभी मत बोलिए:
                      </div>
                      <p className="text-base font-black text-ink-900 line-through">
                        &ldquo;{currentRule.wrongExample}&rdquo;
                      </p>
                      <p className="text-xs font-bold opacity-85 mt-1">
                        <strong>गलती की वजह:</strong> {currentRule.whyWrongHindi}
                      </p>
                    </div>

                    <div className="bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-400 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase">
                        <CheckCircle2 className="w-4 h-4" /> ✅ हमेशा ऐसे बोलिए:
                      </div>
                      <p className="text-base font-black text-ink-900">
                        &ldquo;{currentRule.correctExample}&rdquo;
                      </p>
                      <SpeechPlayer
                        text={currentRule.correctExample}
                        lang="en-IN"
                        label="सही उच्चारण सुनें"
                        className="!text-xs !py-1.5 !px-3.5 !min-h-[38px] mt-1"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActivePillar('practice')}
                    className="px-7 py-3.5 bg-cobalt-500 hover:bg-cobalt-600 text-white rounded-full font-black text-sm shadow-tactile flex items-center gap-2 transition-all"
                  >
                    नियम समझ आ गया? अब अभ्यास करें <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE */}
            {activePillar === 'practice' && (
              <div className="bg-white rounded-[32px] p-6 sm:p-8 border-2 border-ink-900/10 shadow-card space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black opacity-65 uppercase tracking-wider">
                    Question {currentQuestionIndex + 1} of {currentRule.practiceQuestions.length}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-black bg-sunshine-300 text-ink-900">
                    +25 Fluency Points
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-black">{activeQuestion.questionPrompt}</h3>
                  <p className="text-sm sm:text-base font-bold text-tealbrand-700">
                    {activeQuestion.questionHindi}
                  </p>
                </div>

                {activeQuestion.type === 'speech_translation' && (
                  <div className="bg-tealbrand-50 p-6 rounded-[24px] border-2 border-tealbrand-200 text-center space-y-4">
                    <p className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                      🎙️ सीधा बोलकर जवाब दीजिए (Voice First):
                    </p>
                    <div className="flex justify-center">
                      <WhatsAppVoiceButton
                        lang="en-IN"
                        size="large"
                        onSpeechRecognized={(transcript) => handleEvaluatePractice(transcript, true)}
                      />
                    </div>
                    {speechTranscript && (
                      <p className="text-sm font-bold">
                        आपने बोला: <span className="font-black text-cobalt-600">&ldquo;{speechTranscript}&rdquo;</span>
                      </p>
                    )}
                    <p className="text-xs opacity-70 font-bold">
                      💡 या नीचे दिए गए विकल्पों में से सही उत्तर पर टैप करें:
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeQuestion.options.map((opt, i) => {
                    const isSelected = selectedAnswer === opt;
                    const isCorrectChoice =
                      evaluationResult &&
                      opt.trim().toLowerCase() === activeQuestion.correctAnswer.trim().toLowerCase();

                    return (
                      <button
                        key={i}
                        onClick={() => handleEvaluatePractice(opt, false)}
                        className={`p-4 rounded-2xl text-left border-2 text-sm sm:text-base font-black transition-all flex items-center justify-between ${
                          isSelected
                            ? evaluationResult?.isCorrect
                              ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                              : 'bg-blush-100 border-coral-500 text-coral-600'
                            : isCorrectChoice
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                            : 'bg-cream-50 border-ink-900/15 hover:bg-sunshine-100 text-ink-900'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && evaluationResult?.isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        )}
                        {isSelected && !evaluationResult?.isCorrect && (
                          <XCircle className="w-5 h-5 text-coral-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {evaluationResult && (
                  <div
                    className={`p-5 rounded-2xl border-2 space-y-2 animate-fadeIn ${
                      evaluationResult.isCorrect
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-sunshine-100 border-sunshine-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {evaluationResult.isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <HelpCircle className="w-5 h-5 text-coral-600" />
                        )}
                        <span className="font-black text-sm">
                          {evaluationResult.isCorrect ? 'शाबाश! सही उत्तर' : 'दीदी का सुझाव'}
                        </span>
                      </div>
                      {isAutoAdvancing && (
                        <span className="text-xs font-black text-cobalt-600 animate-pulse">
                          अगले कदम पर जा रहे हैं... ⏩
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold">{evaluationResult.feedbackHindi}</p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: CONVERSATIONAL BENEFIT */}
            {activePillar === 'benefit' && (
              <div className="space-y-6">
                <div className="bg-tealbrand-500 text-white rounded-[28px] p-6 sm:p-8 shadow-tactile-lg space-y-3">
                  <span className="px-3.5 py-1 rounded-full text-xs font-black bg-sunshine-400 text-ink-900">
                    🌍 वास्तविक जीवन में प्रयोग: {currentRule.conversationalBenefit.situationTitleHindi}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black">
                    {currentRule.conversationalBenefit.situationTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 font-semibold leading-relaxed">
                    {currentRule.conversationalBenefit.whyItMattersHindi}
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-6 border-2 border-ink-900/10 shadow-card space-y-4">
                  <div className="flex items-center justify-between border-b-2 border-cream-200 pb-3">
                    <p className="text-xs font-black uppercase tracking-wider opacity-65 flex items-center gap-1.5">
                      <Languages className="w-4 h-4 text-cobalt-500" />
                      इस नियम से जुड़ी असली बातचीत (Real Dialogue):
                    </p>
                    <span className="text-xs text-tealbrand-700 font-black">Listen &amp; Repeat</span>
                  </div>

                  <div className="space-y-4">
                    {currentRule.conversationalBenefit.dialogueSnippet.map((turn, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border-2 space-y-1.5 ${
                          turn.speaker === 'You'
                            ? 'bg-sunshine-100 border-sunshine-400 ml-4'
                            : 'bg-lavender-100 border-lavender-300 mr-4'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black">
                            {turn.speakerHindi} ({turn.speaker})
                          </span>
                          <SpeechPlayer
                            text={turn.text}
                            lang="en-IN"
                            label="आवाज़ सुनें"
                            className="!text-xs !py-1 !px-3 !min-h-[36px]"
                          />
                        </div>
                        <p className="text-base font-black">{turn.text}</p>
                        <p className="text-xs opacity-70 font-mono font-bold">
                          उच्चारण: {turn.phoneticHindi}
                        </p>
                        <p className="text-xs opacity-85 font-semibold">{turn.hindi}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blush-100 p-4 rounded-2xl border-2 border-blush-200 text-xs font-bold">
                    💡 <strong>आज का व्यावहारिक सुझाव:</strong>{' '}
                    {currentRule.conversationalBenefit.practicalTipHindi}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={handlePrevRule}
                    disabled={currentRuleIndex === 0}
                    className="px-5 py-3 rounded-full bg-white border-2 border-ink-900/15 text-xs font-black disabled:opacity-30 flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" /> पिछला नियम
                  </button>

                  <button
                    onClick={handleNextRule}
                    disabled={currentRuleIndex === GOLDEN_RULES.length - 1}
                    className="px-6 py-3.5 bg-ink-900 text-white rounded-full text-xs sm:text-sm font-black shadow-tactile flex items-center gap-2 hover:bg-cobalt-600"
                  >
                    अगला सुनहरा नियम (#{currentRule.number + 1}) <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
