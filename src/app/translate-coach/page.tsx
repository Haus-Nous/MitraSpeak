'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Languages,
  Volume2,
  Sparkles,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  XCircle,
  RotateCcw,
  BookMarked,
  Award,
  BookmarkCheck,
  ChevronRight,
  ChevronLeft,
  Sun,
  ShoppingBasket,
  HeartPulse,
  Coffee,
  Compass,
  Users,
  Headphones,
  Send,
} from 'lucide-react';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SpeechPlayer from '@/components/SpeechPlayer';
import LevelSelector from '@/components/LevelSelector';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import { ORAL_CHALLENGES, OralChallenge } from '@/lib/translate-engine';
import { REPEAT_DRILLS, evaluateRepeatAttempt } from '@/lib/learning-hub';
import { ProficiencyTier, TierBadge } from '@/lib/curriculum';

interface VocabularyItem {
  word: string;
  hindiMeaning: string;
  phonetic?: string;
}

interface MistakeItem {
  id: string;
  type: string;
  userPart: string;
  suggestedPart: string;
  explanationHindi: string;
}

interface TranslationData {
  hindiText: string;
  idealEnglish: string;
  phoneticHindi: string;
  alternatives?: string[];
  vocabulary: VocabularyItem[];
  culturalTipHindi?: string;
}

interface VerificationData {
  score: number;
  isAccurate: boolean;
  userAttempt: string;
  targetEnglish: string;
  mistakes: MistakeItem[];
  encouragingMessageHindi: string;
  correctSentence: string;
}

const ICON_MAP: Record<string, any> = {
  Sun,
  ShoppingBasket,
  HeartPulse,
  Coffee,
  Volume2,
  Compass,
  Users,
  Send,
};

const SAMPLE_PROMPTS = [
  { label: 'स्कूल और सुबह', text: 'मुझे कल सुबह जल्दी उठना है क्योंकि बच्चों का स्कूल है' },
  { label: 'धीरे बोलने की विनती', text: 'कृपया क्या आप थोड़ा धीरे बोल सकते हैं?' },
  { label: 'डॉक्टर क्लिनिक', text: 'डॉक्टर साहब, मेरे सिर में दो दिन से तेज दर्द हो रहा है' },
  { label: 'सब्जी मंडी', text: 'भैया, ताज़ा टमाटर क्या भाव दिया?' },
  { label: 'कैफे / चाय', text: 'एक अदरक वाली चाय जिसमें चीनी बहुत कम हो' },
  { label: 'बधाई संदेश', text: 'आपकी नई नौकरी पर बहुत-बहुत बधाई' },
];

export default function TranslateCoachPage() {
  const { highContrast } = useAccessibility();

  const [activeMode, setActiveMode] = useState<'challenge' | 'repeat' | 'custom'>('challenge');
  const [selectedLevel, setSelectedLevel] = useState<ProficiencyTier>('all');

  const [challengeIdx, setChallengeIdx] = useState(0);
  const filteredChallenges = selectedLevel === 'all'
    ? ORAL_CHALLENGES
    : ORAL_CHALLENGES.filter((c) => c.level === selectedLevel);
  const safeChallengeIdx = challengeIdx >= filteredChallenges.length ? 0 : challengeIdx;
  const currentChallenge: OralChallenge = filteredChallenges[safeChallengeIdx] || ORAL_CHALLENGES[0];

  const [drillIdx, setDrillIdx] = useState(0);
  const filteredDrills = selectedLevel === 'all'
    ? REPEAT_DRILLS
    : REPEAT_DRILLS.filter((d) => d.level === selectedLevel);
  const safeDrillIdx = drillIdx >= filteredDrills.length ? 0 : drillIdx;
  const currentDrill = filteredDrills[safeDrillIdx] || REPEAT_DRILLS[0];
  const [repeatResult, setRepeatResult] = useState<any | null>(null);
  const [isEvaluatingRepeat, setIsEvaluatingRepeat] = useState(false);

  const [hindiInput, setHindiInput] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translation, setTranslation] = useState<TranslationData | null>(null);

  const [englishAttempt, setEnglishAttempt] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verification, setVerification] = useState<VerificationData | null>(null);

  const [bookmarkedWords, setBookmarkedWords] = useState<Record<string, boolean>>({});

  const handleNextChallenge = () => {
    const total = filteredChallenges.length;
    if (total === 0) return;
    setChallengeIdx((safeChallengeIdx + 1) % total);
    setEnglishAttempt('');
    setVerification(null);
  };

  const handlePrevChallenge = () => {
    const total = filteredChallenges.length;
    if (total === 0) return;
    setChallengeIdx((safeChallengeIdx - 1 + total) % total);
    setEnglishAttempt('');
    setVerification(null);
  };

  const handleEvaluateRepeat = async (spokenText?: string) => {
    const text = (spokenText || englishAttempt).trim();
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
    } catch {
      setRepeatResult(evaluateRepeatAttempt(currentDrill.targetEnglish, text));
    } finally {
      setIsEvaluatingRepeat(false);
    }
  };

  const handleTranslate = async (textToTranslate?: string) => {
    const text = (textToTranslate || hindiInput).trim();
    if (!text) return;

    setIsTranslating(true);
    setTranslation(null);
    setVerification(null);
    setEnglishAttempt('');

    try {
      const res = await fetch('/api/translate-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'translate', hindiText: text }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setTranslation(data.translation);
      } else {
        alert(data.error || 'Failed to translate.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error during translation.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleVerify = async (targetEnglishText?: string, hindiSourceText?: string) => {
    const target = targetEnglishText || translation?.idealEnglish;
    const source = hindiSourceText || translation?.hindiText;
    if (!target || !source || !englishAttempt.trim()) return;

    setIsVerifying(true);
    setVerification(null);

    try {
      const res = await fetch('/api/translate-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          hindiText: source,
          targetEnglish: target,
          userAttempt: englishAttempt.trim(),
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setVerification(data.verification);
      } else {
        alert(data.error || 'Failed to verify attempt.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error during mistake verification.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleBookmark = async (word: string, hindiMeaning: string, phonetic?: string) => {
    try {
      const res = await fetch('/api/vocabulary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          word,
          hindiMeaning,
          phonetic: phonetic || undefined,
          category: 'Voice Coach',
        }),
      });

      if (res.ok) {
        setBookmarkedWords((prev) => ({ ...prev, [word]: true }));
      }
    } catch (err) {
      console.error('Bookmark error:', err);
    }
  };

  const handleReset = () => {
    setHindiInput('');
    setTranslation(null);
    setVerification(null);
    setEnglishAttempt('');
  };

  const IconComponent = ICON_MAP[currentChallenge.icon] || Headphones;

  return (
    <div className="space-y-8 py-2 max-w-4xl mx-auto">
      <SectionSubNav section="speak" />
      {/* Vibrant Header Banner */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-cobalt-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-sunshine-400 text-ink-900 border-2 border-ink-900 flex items-center justify-center font-black text-2xl shadow-tactile shrink-0">
              दीदी
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-xs font-black bg-coral-500 text-white">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Female Indian Voice Coach &bull; आरती दीदी</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Hindi to English Oral Coach
              </h1>
              <p className="text-base text-white/90 font-semibold">
                आरती दीदी हिंदी में बोलकर आपसे पूछेंगी, आप अंग्रेजी में बोलें, और दीदी आपकी गलतियाँ प्यार से सुधारेंगी!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={handleReset}
              className="!min-h-[44px] px-4 py-2 rounded-full bg-white/20 text-white border border-white/30 hover:bg-white/30 text-sm font-black flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <Link
              href="/vocabulary"
              className="!min-h-[44px] px-4 py-2 rounded-full bg-sunshine-400 text-ink-900 hover:bg-sunshine-300 text-sm font-black flex items-center gap-2 transition-colors shadow-sm"
            >
              <BookMarked className="w-4 h-4" />
              <span>शब्दकोश</span>
            </Link>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mt-6 pt-5 border-t border-white/25 flex flex-wrap gap-2.5">
          <button
            onClick={() => {
              setActiveMode('challenge');
              setVerification(null);
              setEnglishAttempt('');
            }}
            className={`!min-h-[48px] px-5 py-2 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
              activeMode === 'challenge'
                ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                : 'bg-white/20 text-white border-white/25 hover:bg-white/30'
            }`}
          >
            <Headphones className="w-5 h-5" />
            <span>🎯 दीदी का ओरल टेस्ट</span>
          </button>

          <button
            onClick={() => {
              setActiveMode('custom');
              setVerification(null);
              setEnglishAttempt('');
            }}
            className={`!min-h-[48px] px-5 py-2 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
              activeMode === 'custom'
                ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                : 'bg-white/20 text-white border-white/25 hover:bg-white/30'
            }`}
          >
            <Languages className="w-5 h-5" />
            <span>✍️ अपना वाक्य पूछें</span>
          </button>

          <button
            onClick={() => {
              setActiveMode('repeat');
              setRepeatResult(null);
              setEnglishAttempt('');
            }}
            className={`!min-h-[48px] px-5 py-2 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
              activeMode === 'repeat'
                ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                : 'bg-white/20 text-white border-white/25 hover:bg-white/30'
            }`}
          >
            <RotateCcw className="w-5 h-5" />
            <span>🔁 सुनो और दोहराओ</span>
          </button>

          <Link
            href="/learn"
            className="!min-h-[48px] px-5 py-2 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all bg-blush-100 hover:bg-blush-200 text-ink-900 border-2 border-ink-900/15"
          >
            <Sparkles className="w-5 h-5 text-coral-500" />
            <span>Learn Hub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-4 pt-4 border-t border-white/20">
          <LevelSelector
            selectedTier={selectedLevel}
            onSelectTier={(tier) => {
              setSelectedLevel(tier);
              setChallengeIdx(0);
              setDrillIdx(0);
              setEnglishAttempt('');
              setVerification(null);
              setRepeatResult(null);
            }}
          />
        </div>
      </div>

      {/* MODE 1: ORAL CHALLENGE */}
      {activeMode === 'challenge' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-cream-200 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-sunshine-300 text-ink-900 flex items-center justify-center font-bold">
                  <IconComponent className="w-5 h-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                      {currentChallenge.categoryHindi} &bull; {currentChallenge.category}
                    </span>
                    <TierBadge level={currentChallenge.level || 'beginner'} />
                  </div>
                  <div className="text-sm font-black opacity-65">
                    चुनौती {safeChallengeIdx + 1} / {filteredChallenges.length}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevChallenge}
                  aria-label="Previous Challenge"
                  className="!min-h-[44px] !min-w-[44px] p-2 rounded-full bg-cream-100 border-2 border-ink-900/15 hover:bg-sunshine-200 flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextChallenge}
                  aria-label="Next Challenge"
                  className="!min-h-[44px] !min-w-[44px] p-2 rounded-full bg-cream-100 border-2 border-ink-900/15 hover:bg-sunshine-200 flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-[24px] border-2 bg-sunshine-100 border-sunshine-400 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black bg-ink-900 text-sunshine-300">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>आरती दीदी का सवाल (Didi Asks in Hindi)</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black pt-1 leading-snug">
                    &ldquo;{currentChallenge.hindiPrompt}&rdquo;
                  </h2>
                </div>

                <div className="shrink-0">
                  <SpeechPlayer
                    text={currentChallenge.didiSpeechHindi}
                    label="दीदी की आवाज़ में सुनें"
                    lang="hi-IN"
                    size="large"
                    femaleVoice={true}
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border-2 border-sunshine-300 flex items-center gap-3">
                <span className="text-xl shrink-0">🎯</span>
                <p className="text-base font-black">
                  आरती दीदी ने कहा: <em>&ldquo;अब माइक दबाकर इसे अंग्रेजी में बोलकर दिखाइए!&rdquo;</em>
                </p>
              </div>

              {currentChallenge.hints && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-xs font-black uppercase tracking-wider opacity-65">
                    💡 मददगार शब्द (Helpful Words):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentChallenge.hints.map((h, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1 rounded-full text-xs font-black bg-white border border-ink-900/15 shadow-sm"
                      >
                        {h.word} &rarr; <span className="text-tealbrand-700">{h.hindiMeaning}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-cobalt-500 text-white flex items-center justify-center font-black text-sm">
                  2
                </span>
                <h3 className="text-xl font-black">
                  अब आप इसे अंग्रेजी में बोलें (Speak your English translation):
                </h3>
              </div>

              <textarea
                rows={2}
                value={englishAttempt}
                onChange={(e) => setEnglishAttempt(e.target.value)}
                placeholder="यहाँ अंग्रेजी में बोलें या लिखें... उदा. I need to wake up early tomorrow because kids have school"
                className="w-full p-4 rounded-2xl border-2 border-ink-900/15 bg-cream-50 text-lg font-bold focus:outline-none focus:ring-4 focus:border-cobalt-500 focus:ring-cobalt-100"
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <WhatsAppVoiceButton
                    onSpeechRecognized={(spokenEnglish) => setEnglishAttempt(spokenEnglish)}
                    disabled={isVerifying}
                  />
                  <span className="text-sm font-black opacity-80">
                    माइक दबाकर अंग्रेजी में बोलें
                  </span>
                </div>

                <button
                  onClick={() => handleVerify(currentChallenge.idealEnglish, currentChallenge.hindiPrompt)}
                  disabled={isVerifying || !englishAttempt.trim()}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
                    isVerifying || !englishAttempt.trim()
                      ? 'opacity-40 cursor-not-allowed bg-cream-300'
                      : 'bg-cobalt-500 text-white hover:bg-cobalt-600 shadow-tactile'
                  }`}
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>{isVerifying ? 'गलतियाँ जाँची जा रही हैं...' : 'मेरी गलतियाँ सुधारें (Check Mistakes)'}</span>
                </button>
              </div>
            </div>
          </div>

          {verification && (
            <div
              className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 animate-fade-in ${
                verification.isAccurate
                  ? 'bg-emerald-50 border-emerald-400'
                  : 'bg-sunshine-50 border-sunshine-400'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
                      verification.score >= 85
                        ? 'bg-tealbrand-500'
                        : verification.score >= 70
                        ? 'bg-sunshine-500'
                        : 'bg-coral-500'
                    }`}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Fluency Score: {verification.score} / 100</h3>
                    <p className="text-sm font-bold opacity-80">
                      {verification.score >= 85
                        ? 'अद्भुत! बहुत ही सुंदर और स्पष्ट अंग्रेजी बोली आपने!'
                        : 'अच्छा प्रयास! थोड़ा सा सुधार बाकी है।'}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sunshine-400 text-ink-900 font-black text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>+20 Fluency Points Earned!</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border-2 border-ink-900/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                    आरती दीदी का संदेश (Didi&apos;s Feedback):
                  </span>
                  <SpeechPlayer
                    text={verification.encouragingMessageHindi}
                    label="सुनें"
                    lang="hi-IN"
                    femaleVoice={true}
                    className="!px-3 !py-1 !text-xs !min-h-[36px]"
                  />
                </div>
                <p className="text-lg font-black">&ldquo;{verification.encouragingMessageHindi}&rdquo;</p>
              </div>

              <div className="p-4 rounded-2xl bg-lavender-100 border-2 border-lavender-300 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-black uppercase tracking-wide text-cobalt-700">
                      सही और स्वाभाविक अंग्रेजी (Ideal Indian English):
                    </span>
                    <p className="text-xl sm:text-2xl font-black mt-0.5">&ldquo;{currentChallenge.idealEnglish}&rdquo;</p>
                    <p className="text-sm font-bold text-cobalt-700 mt-1">उच्चारण: {currentChallenge.phoneticHindi}</p>
                  </div>

                  <SpeechPlayer
                    text={currentChallenge.idealEnglish}
                    label="Listen in English"
                    lang="en-IN"
                    femaleVoice={true}
                    className="!px-4 !py-2.5 !text-sm shrink-0 !bg-cobalt-500"
                  />
                </div>
              </div>

              {verification.mistakes.length === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-700 shrink-0" />
                  <p className="text-base font-black text-emerald-950">
                    शाबाश! आपने बिना किसी बड़ी गलती के बिल्कुल सही अंग्रेजी बोली है।
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-coral-500" />
                    <h4 className="text-lg font-black">
                      आरती दीदी द्वारा खोजी गई गलतियाँ ({verification.mistakes.length} बातें सुधारें):
                    </h4>
                  </div>

                  <div className="space-y-3">
                    {verification.mistakes.map((m, idx) => (
                      <div key={m.id || idx} className="p-5 rounded-2xl bg-white border-2 border-ink-900/10 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-cream-200 pb-2">
                          <div className="flex items-center gap-2 text-coral-600 font-black text-sm">
                            <XCircle className="w-4 h-4" />
                            <span>आपने क्या बोला: &ldquo;{m.userPart}&rdquo;</span>
                          </div>
                          <div className="flex items-center gap-2 text-emerald-700 font-black text-sm">
                            <CheckCircle className="w-4 h-4" />
                            <span>सही तरीका: &ldquo;{m.suggestedPart}&rdquo;</span>
                          </div>
                        </div>
                        <p className="text-base font-bold opacity-85">
                          💡 <strong>आरती दीदी का स्पष्टीकरण:</strong> {m.explanationHindi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-ink-900/10">
                <button
                  onClick={() => {
                    setVerification(null);
                    setEnglishAttempt('');
                  }}
                  className="px-6 py-3 rounded-full bg-white border-2 border-ink-900/15 font-black text-base hover:bg-cream-100"
                >
                  दोबारा अभ्यास करें (Retry)
                </button>

                <button
                  onClick={handleNextChallenge}
                  className="px-7 py-3 rounded-full bg-ink-900 text-white font-black text-base hover:bg-cobalt-600 flex items-center gap-2 shadow-tactile"
                >
                  <span>अगला सवाल (Next Challenge)</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: LISTEN & REPEAT */}
      {activeMode === 'repeat' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-cream-200 pb-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                    अभ्यास {safeDrillIdx + 1} / {filteredDrills.length} &bull; {currentDrill.categoryHindi}
                  </span>
                  <TierBadge level={currentDrill.level || 'beginner'} />
                </div>
                <h2 className="text-xl sm:text-2xl font-black mt-0.5">
                  पहले दीदी को सुनें, फिर खुद दोहराएं (Listen &amp; Repeat)
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const total = filteredDrills.length;
                    setDrillIdx((safeDrillIdx - 1 + total) % (total || 1));
                    setEnglishAttempt('');
                    setRepeatResult(null);
                  }}
                  className="!min-h-[42px] px-4 py-1.5 rounded-full bg-cream-100 border-2 border-ink-900/15 text-sm font-black hover:bg-sunshine-200"
                >
                  पिछला
                </button>
                <button
                  onClick={() => {
                    const total = filteredDrills.length;
                    setDrillIdx((safeDrillIdx + 1) % (total || 1));
                    setEnglishAttempt('');
                    setRepeatResult(null);
                  }}
                  className="!min-h-[42px] px-4 py-1.5 rounded-full bg-cream-100 border-2 border-ink-900/15 text-sm font-black hover:bg-sunshine-200"
                >
                  अगला
                </button>
              </div>
            </div>

            <div className="p-6 rounded-[24px] border-2 bg-tealbrand-50 border-tealbrand-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wide text-tealbrand-700">
                    आरती दीदी का वाक्य (Listen to Coach):
                  </span>
                  <p className="text-2xl sm:text-3xl font-black leading-snug">
                    &ldquo;{currentDrill.targetEnglish}&rdquo;
                  </p>
                  <p className="text-base font-extrabold text-tealbrand-700">
                    🇮🇳 {currentDrill.hindiMeaning}
                  </p>
                  <p className="text-xs opacity-65 font-mono font-bold">
                    उच्चारण: {currentDrill.phoneticHindi}
                  </p>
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
                <h3 className="text-lg font-black">
                  अब आप माइक दबाकर इस वाक्य को दोहराएं (Repeat after Didi):
                </h3>
              </div>

              <textarea
                rows={2}
                value={englishAttempt}
                onChange={(e) => setEnglishAttempt(e.target.value)}
                placeholder="यहाँ दोहराकर बोलें या लिखें..."
                className="w-full p-4 rounded-2xl border-2 border-ink-900/15 bg-cream-50 text-lg font-bold focus:outline-none focus:ring-4 focus:border-cobalt-500 focus:ring-cobalt-100"
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <WhatsAppVoiceButton
                    onSpeechRecognized={(spoken) => {
                      setEnglishAttempt(spoken);
                      handleEvaluateRepeat(spoken);
                    }}
                    disabled={isEvaluatingRepeat}
                  />
                  <span className="text-sm font-black opacity-80">माइक दबाकर दोहराएं</span>
                </div>

                <button
                  onClick={() => handleEvaluateRepeat()}
                  disabled={isEvaluatingRepeat || !englishAttempt.trim()}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
                    isEvaluatingRepeat || !englishAttempt.trim()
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
                      setEnglishAttempt('');
                    }}
                    className="px-5 py-2.5 rounded-full bg-white border-2 border-ink-900/15 font-black text-sm"
                  >
                    दोबारा बोलें (Retry)
                  </button>

                  <button
                    onClick={() => {
                      const total = filteredDrills.length;
                      setDrillIdx((safeDrillIdx + 1) % (total || 1));
                      setEnglishAttempt('');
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

      {/* MODE 3: CUSTOM SENTENCE */}
      {activeMode === 'custom' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-tealbrand-500 text-white flex items-center justify-center font-black text-sm">
                  1
                </span>
                <h2 className="text-2xl font-black">मन की बात हिंदी में बोलें या लिखें</h2>
              </div>
              <p className="text-base opacity-65 font-bold ml-10">
                Speak or type what you wish to express in Hindi or Hinglish:
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-wider opacity-60">
                उदाहरण वाक्य चुनें (Quick Suggestions):
              </span>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_PROMPTS.map((sample, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setHindiInput(sample.text);
                      handleTranslate(sample.text);
                    }}
                    className="!min-h-[42px] px-4 py-1.5 rounded-full text-sm font-bold transition-all border-2 bg-lavender-100 hover:bg-sunshine-200 border-lavender-300 text-ink-900"
                  >
                    &ldquo;{sample.text}&rdquo;
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                rows={3}
                value={hindiInput}
                onChange={(e) => setHindiInput(e.target.value)}
                placeholder="यहाँ हिंदी या हिंग्लिश में बोलें या लिखें..."
                className="w-full p-4 rounded-2xl border-2 border-ink-900/15 bg-cream-50 text-lg font-bold focus:outline-none focus:ring-4 focus:border-tealbrand-500 focus:ring-tealbrand-100"
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <WhatsAppVoiceButton
                    onSpeechRecognized={(spokenHindi) => {
                      setHindiInput(spokenHindi);
                      handleTranslate(spokenHindi);
                    }}
                    disabled={isTranslating}
                  />
                  <span className="text-sm font-black opacity-75">माइक दबाकर हिंदी में बोलें</span>
                </div>

                <button
                  onClick={() => handleTranslate()}
                  disabled={isTranslating || !hindiInput.trim()}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
                    isTranslating || !hindiInput.trim()
                      ? 'opacity-40 cursor-not-allowed bg-cream-300'
                      : 'bg-tealbrand-500 text-white hover:bg-tealbrand-600 shadow-tactile'
                  }`}
                >
                  <Languages className="w-5 h-5" />
                  <span>{isTranslating ? 'अनुवाद हो रहा है...' : 'अंग्रेजी में अनुवाद करो'}</span>
                  <ArrowRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
          </div>

          {translation && (
            <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sunshine-400 text-ink-900 flex items-center justify-center font-black text-sm">
                    2
                  </span>
                  <h2 className="text-2xl font-black">आरती दीदी का सही अंग्रेजी अनुवाद</h2>
                </div>
                <span className="text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full bg-tealbrand-100 text-tealbrand-700">
                  Ideal English
                </span>
              </div>

              <div className="p-6 rounded-[24px] border-2 bg-sunshine-100 border-sunshine-400 space-y-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                    अंग्रेजी में ऐसे बोलिए (Speak in English):
                  </span>
                  <p className="text-2xl sm:text-3xl font-black mt-1 leading-snug">
                    &ldquo;{translation.idealEnglish}&rdquo;
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border-2 border-sunshine-300 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-black opacity-60 uppercase tracking-wide">
                      हिंदी में सही उच्चारण (Phonetics):
                    </span>
                    <p className="text-lg font-black text-cobalt-600 mt-0.5">{translation.phoneticHindi}</p>
                  </div>

                  <SpeechPlayer
                    text={translation.idealEnglish}
                    label="Listen • सुनें"
                    className="!py-2 !px-4 !text-sm shrink-0"
                  />
                </div>

                {translation.culturalTipHindi && (
                  <p className="text-sm font-bold italic opacity-85">
                    💡 <strong>आरती दीदी का सुझाव:</strong> {translation.culturalTipHindi}
                  </p>
                )}
              </div>

              {translation.vocabulary && translation.vocabulary.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-black uppercase tracking-wider opacity-60">
                    महत्वपूर्ण शब्द (Key Words):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {translation.vocabulary.map((vocab, idx) => {
                      const isSaved = bookmarkedWords[vocab.word];
                      return (
                        <div key={idx} className="p-4 rounded-2xl border-2 border-ink-900/10 bg-cream-50 flex flex-col justify-between">
                          <div>
                            <h4 className="font-black text-base">{vocab.word}</h4>
                            <p className="text-sm text-tealbrand-700 font-bold">{vocab.hindiMeaning}</p>
                            {vocab.phonetic && (
                              <p className="text-xs opacity-60 mt-0.5 font-mono">{vocab.phonetic}</p>
                            )}
                          </div>

                          <button
                            onClick={() => handleBookmark(vocab.word, vocab.hindiMeaning, vocab.phonetic)}
                            disabled={isSaved}
                            className={`!min-h-[40px] mt-3 py-1.5 px-3 rounded-full text-xs font-black flex items-center justify-center gap-1.5 transition-colors ${
                              isSaved
                                ? 'bg-emerald-500 text-white'
                                : 'bg-white text-ink-900 border-2 border-ink-900/15 hover:bg-sunshine-200'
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
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {translation && (
            <div className="p-6 sm:p-8 rounded-[32px] border-2 bg-white border-ink-900/15 shadow-card space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-cobalt-500 text-white flex items-center justify-center font-black text-sm">
                    3
                  </span>
                  <h2 className="text-2xl font-black">अब आप इसे अंग्रेजी में बोलें</h2>
                </div>
                <p className="text-base opacity-65 font-bold ml-10">
                  Now speak or type this English sentence. Didi will review your mistakes:
                </p>
              </div>

              <div className="space-y-4">
                <textarea
                  rows={2}
                  value={englishAttempt}
                  onChange={(e) => setEnglishAttempt(e.target.value)}
                  placeholder="माइक दबाकर अंग्रेजी में बोलें या यहाँ लिखें..."
                  className="w-full p-4 rounded-2xl border-2 border-ink-900/15 bg-cream-50 text-lg font-bold focus:outline-none focus:ring-4 focus:border-cobalt-500 focus:ring-cobalt-100"
                />

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <WhatsAppVoiceButton
                      onSpeechRecognized={(spokenEnglish) => setEnglishAttempt(spokenEnglish)}
                      disabled={isVerifying}
                    />
                    <span className="text-sm font-black opacity-75">माइक दबाकर अंग्रेजी में बोलें</span>
                  </div>

                  <button
                    onClick={() => handleVerify()}
                    disabled={isVerifying || !englishAttempt.trim()}
                    className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
                      isVerifying || !englishAttempt.trim()
                        ? 'opacity-40 cursor-not-allowed bg-cream-300'
                        : 'bg-cobalt-500 text-white hover:bg-cobalt-600 shadow-tactile'
                    }`}
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>{isVerifying ? 'जाँच हो रही है...' : 'मेरी गलतियाँ जाँचें'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {verification && (
            <div
              className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 animate-fade-in ${
                verification.isAccurate ? 'bg-emerald-50 border-emerald-400' : 'bg-sunshine-50 border-sunshine-400'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
                      verification.score >= 85 ? 'bg-tealbrand-500' : verification.score >= 70 ? 'bg-sunshine-500' : 'bg-coral-500'
                    }`}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Fluency Score: {verification.score} / 100</h3>
                    <p className="text-sm font-bold opacity-80">
                      {verification.score >= 85 ? 'बहुत ही सुंदर उच्चारण एवं समझ!' : 'अच्छा प्रयास! थोड़ा सा सुधार बाकी है।'}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sunshine-400 font-black text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>+20 Fluency Points Added!</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border-2 border-ink-900/10 space-y-1">
                <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                  आरती दीदी का संदेश &bull; Didi&apos;s Advice:
                </span>
                <p className="text-lg font-black">&ldquo;{verification.encouragingMessageHindi}&rdquo;</p>
              </div>

              {verification.mistakes.length === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-700 shrink-0" />
                  <p className="text-base font-black text-emerald-950">
                    कोई बड़ी गलती नहीं मिली! आपका वाक्य व्याकरण और बोलचाल के लिहाज से बिल्कुल सही है।
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-coral-500" />
                    <h4 className="text-lg font-black">
                      इन गलतियों पर ध्यान दें ({verification.mistakes.length} बातें सुधारें):
                    </h4>
                  </div>

                  <div className="space-y-3">
                    {verification.mistakes.map((m, idx) => (
                      <div key={m.id || idx} className="p-5 rounded-2xl bg-white border-2 border-ink-900/10 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-cream-200 pb-2">
                          <div className="flex items-center gap-2 text-coral-600 font-black text-sm">
                            <XCircle className="w-4 h-4" />
                            <span>आपने क्या कहा: &ldquo;{m.userPart}&rdquo;</span>
                          </div>
                          <div className="flex items-center gap-2 text-emerald-700 font-black text-sm">
                            <CheckCircle className="w-4 h-4" />
                            <span>सही तरीका: &ldquo;{m.suggestedPart}&rdquo;</span>
                          </div>
                        </div>
                        <p className="text-base font-bold opacity-85">
                          💡 <strong>आरती दीदी का सरल स्पष्टीकरण:</strong> {m.explanationHindi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-ink-900/10">
                <button
                  onClick={() => {
                    setVerification(null);
                    setEnglishAttempt('');
                  }}
                  className="px-6 py-3 rounded-full bg-white border-2 border-ink-900/15 font-black text-base"
                >
                  दोबारा अभ्यास करें (Try Again)
                </button>

                <Link
                  href="/vocabulary"
                  className="px-7 py-3 rounded-full bg-ink-900 text-white font-black text-base hover:bg-cobalt-600 flex items-center gap-2 shadow-tactile"
                >
                  <BookMarked className="w-5 h-5" />
                  <span>मेरा शब्दकोश देखें</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
