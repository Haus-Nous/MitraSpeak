'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Mic,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import AartiDidiAvatar, { AvatarState } from '@/components/AartiDidiAvatar';
import SentenceBuilderWidget from '@/components/SentenceBuilderWidget';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SpeechPlayer from '@/components/SpeechPlayer';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import {
  SVO_CHALLENGES,
  AUXILIARY_DRILLS,
  AARTI_DIDI_AVATAR_MESSAGES,
  SVOExercise,
  AuxiliaryDrill,
} from '@/lib/level0-curriculum';

export default function ClassroomPage() {
  const { highContrast } = useAccessibility();

  const [activeTab, setActiveTab] = useState<'svo' | 'auxiliary' | 'voice'>('svo');
  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [avatarHindiMessage, setAvatarHindiMessage] = useState(AARTI_DIDI_AVATAR_MESSAGES.welcome.hindi);
  const [avatarEnglishMessage, setAvatarEnglishMessage] = useState(AARTI_DIDI_AVATAR_MESSAGES.welcome.english);

  const autoAdvanceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);

  const [svoIdx, setSvoIdx] = useState(0);
  const currentSVO: SVOExercise = SVO_CHALLENGES[svoIdx] || SVO_CHALLENGES[0];

  const [auxIdx, setAuxIdx] = useState(0);
  const currentAux: AuxiliaryDrill = AUXILIARY_DRILLS[auxIdx] || AUXILIARY_DRILLS[0];
  const [selectedAuxOption, setSelectedAuxOption] = useState<string | null>(null);
  const [auxVoiceTranscribed, setAuxVoiceTranscribed] = useState('');
  const [auxFeedback, setAuxFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [spokenAttempt, setSpokenAttempt] = useState('');
  const [voiceEvaluation, setVoiceEvaluation] = useState<any | null>(null);
  const [isEvaluatingVoice, setIsEvaluatingVoice] = useState(false);

  const [sessionPoints, setSessionPoints] = useState(0);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    };
  }, []);

  const goToNextSVO = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    setSvoIdx((prev) => (prev + 1) % SVO_CHALLENGES.length);
    setIsAutoAdvancing(false);
    setAvatarState('idle');
  };

  const goToNextAux = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    setAuxIdx((prev) => (prev + 1) % AUXILIARY_DRILLS.length);
    setSelectedAuxOption(null);
    setAuxFeedback(null);
    setAuxVoiceTranscribed('');
    setIsAutoAdvancing(false);
    setAvatarState('idle');
  };

  const handleSVOSuccess = async (sentence: string) => {
    setAvatarState('cheering');
    const celebrationMsg = AARTI_DIDI_AVATAR_MESSAGES.successCelebration[
      Math.floor(Math.random() * AARTI_DIDI_AVATAR_MESSAGES.successCelebration.length)
    ];
    setAvatarHindiMessage(celebrationMsg);
    setAvatarEnglishMessage(`Excellent work! You constructed: "${sentence}"`);
    setSessionPoints((prev) => prev + 20);
    setIsAutoAdvancing(true);

    try {
      await fetch('/api/grammar/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_svo',
          exerciseId: currentSVO.id,
          constructedSentence: sentence,
          targetSentence: currentSVO.targetSentence,
        }),
      });
    } catch (e) {
      console.warn('API eval skipped:', e);
    }

    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    autoAdvanceTimerRef.current = setTimeout(() => {
      goToNextSVO();
    }, 1800);
  };

  const handleSVOMistake = (hint: string) => {
    setAvatarState('explaining');
    setAvatarHindiMessage(hint);
    setAvatarEnglishMessage('Let us try once more. Put the Subject first, then the Verb, then the Object!');
    setIsAutoAdvancing(false);
  };

  const handleSelectAuxOption = async (option: string) => {
    setSelectedAuxOption(option);
    const isCorrect = option.toLowerCase() === currentAux.targetWord.toLowerCase();

    if (isCorrect) {
      setAvatarState('cheering');
      setAvatarHindiMessage(`शाबाश! बिल्कुल सही उत्तर: "${option}"। ${currentAux.explanationHindi}`);
      setAvatarEnglishMessage(`Correct! "${option}" is the right auxiliary verb.`);
      setAuxFeedback({
        isCorrect: true,
        message: `शाबाश! बिल्कुल सही उत्तर: "${option}"। अगला अभ्यास शुरू हो रहा है... ⏩`,
      });
      setSessionPoints((prev) => prev + 10);
      setIsAutoAdvancing(true);

      try {
        await fetch('/api/grammar/evaluate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'evaluate_auxiliary',
            drillId: currentAux.id,
            chosenWord: option,
            targetWord: currentAux.targetWord,
          }),
        });
      } catch (e) {
        console.warn('Aux eval API skipped:', e);
      }

      if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = setTimeout(() => {
        goToNextAux();
      }, 1800);
    } else {
      setAvatarState('explaining');
      setAvatarHindiMessage(`थोड़ा सा ध्यान दीजिए: यहाँ "${currentAux.targetWord}" आएगा। ${currentAux.explanationHindi}`);
      setAvatarEnglishMessage(`Incorrect choice. The right auxiliary verb here is "${currentAux.targetWord}".`);
      setAuxFeedback({
        isCorrect: false,
        message: `यहाँ "${currentAux.targetWord}" आएगा। ${currentAux.explanationHindi}`,
      });
      setIsAutoAdvancing(false);
    }
  };

  const handleAuxVoiceSpeech = (transcript: string) => {
    setAuxVoiceTranscribed(transcript);
    const clean = transcript.toLowerCase().replace(/[^a-z ]/g, '').trim();
    const words = clean.split(/\s+/);

    const matchedOption = currentAux.options.find((opt) => words.includes(opt));
    if (matchedOption) {
      handleSelectAuxOption(matchedOption);
    } else if (clean.includes(currentAux.targetWord.toLowerCase())) {
      handleSelectAuxOption(currentAux.targetWord);
    } else {
      setAvatarState('explaining');
      setAvatarHindiMessage(`सुना गया: "${transcript}" — कृपया ${currentAux.options.join(' / ')} में से सही शब्द बोलें!`);
    }
  };

  const handleEvaluateVoice = async (speechText?: string) => {
    const text = (speechText || spokenAttempt).trim();
    if (!text) return;

    setIsEvaluatingVoice(true);
    setAvatarState('listening');

    try {
      const res = await fetch('/api/grammar/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_voice',
          targetSentence: currentSVO.targetSentence,
          userSpoken: text,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setVoiceEvaluation(data);
        if (data.isSuccess) {
          setAvatarState('cheering');
          setAvatarHindiMessage('शाबाश! आपका उच्चारण बहुत साफ और सुंदर है! अगले वाक्य पर जा रहे हैं... ⏩');
          setAvatarEnglishMessage(`Great job speaking: "${text}"`);
          setSessionPoints((prev) => prev + 15);
          setIsAutoAdvancing(true);

          if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
          autoAdvanceTimerRef.current = setTimeout(() => {
            setSvoIdx((prev) => (prev + 1) % SVO_CHALLENGES.length);
            setSpokenAttempt('');
            setVoiceEvaluation(null);
            setIsAutoAdvancing(false);
            setAvatarState('idle');
          }, 2000);
        } else {
          setAvatarState('explaining');
          setAvatarHindiMessage('बहुत अच्छी कोशिश! एक बार दीदी को धीमी गति से सुनकर दोबारा दोहराएँ।');
          setAvatarEnglishMessage('Good attempt! Listen to Didi once more and repeat.');
          setIsAutoAdvancing(false);
        }
      }
    } catch (e) {
      console.warn('Voice eval API error:', e);
    } finally {
      setIsEvaluatingVoice(false);
    }
  };

  return (
    <div className="space-y-7 py-2 max-w-5xl mx-auto">
      {/* Top Go Back & Step Indicator Pills */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <Link
          href="/dashboard"
          className="min-h-[52px] px-5 py-2.5 rounded-full bg-white border-2 border-ink-900/15 text-ink-900 font-black text-sm sm:text-base flex items-center gap-2 shadow-sm hover:bg-sunshine-100 transition-all shrink-0"
        >
          <ChevronLeft className="w-5 h-5 text-cobalt-600" />
          <span>वापस जाएँ &bull; Go Back</span>
        </Link>

        <div className="px-5 py-3 rounded-full bg-ink-900 text-white font-mono text-xs sm:text-sm font-black flex items-center gap-2.5 shadow-tactile">
          <span className="w-2.5 h-2.5 rounded-full bg-sunshine-400 animate-ping" />
          <span>
            {activeTab === 'svo' && 'Step 1 of 3 • चरण 1: वाक्य निर्माण (SVO)'}
            {activeTab === 'auxiliary' && 'Step 2 of 3 • चरण 2: सहायक क्रियाएँ (is/am/are)'}
            {activeTab === 'voice' && 'Step 3 of 3 • चरण 3: बोलकर दोहराएँ (Voice Echo)'}
          </span>
        </div>
      </div>

      {/* Vibrant Classroom Header */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-cyan-400 text-white'
            : 'bg-tealbrand-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-sunshine-400 text-ink-900 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Level 0: Foundations &bull; बुनियादी स्तर</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Aarti Didi&apos;s English Classroom &bull; आरती दीदी की कक्षा
            </h1>
            <p className="text-base sm:text-lg text-white/90 font-semibold max-w-2xl">
              शुरुआती व्याकरण: <strong>is / am / are</strong>, <strong>was / were</strong>, और{' '}
              <strong>Subject + Verb + Object</strong> वाक्य निर्माण।
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white text-ink-900 p-4 rounded-[24px] border-2 border-ink-900/15 shrink-0 shadow-tactile">
            <div className="w-12 h-12 rounded-2xl bg-sunshine-400 text-ink-900 flex items-center justify-center font-black text-xl">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="text-2xl font-black">+{sessionPoints} Pts</div>
              <div className="text-xs font-black uppercase tracking-wider opacity-60">Classroom Points</div>
            </div>
          </div>
        </div>

        {/* Colorful Tab Switcher */}
        <div className="mt-6 pt-5 border-t border-white/25 flex flex-wrap gap-3">
          <button
            onClick={() => {
              setActiveTab('svo');
              setAvatarState('idle');
              setAvatarHindiMessage(AARTI_DIDI_AVATAR_MESSAGES.svoEncouragement.hindi);
              setAvatarEnglishMessage(AARTI_DIDI_AVATAR_MESSAGES.svoEncouragement.english);
            }}
            className={`px-5 py-3 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
              activeTab === 'svo'
                ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
            }`}
          >
            <span>🧩</span>
            <span>1. वाक्य निर्माण (SVO Builder)</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('auxiliary');
              setAvatarState('explaining');
              setAvatarHindiMessage('यहाँ सीखिए कब "is", "am", "are" या "was", "were" लगाना है!');
              setAvatarEnglishMessage('Learn when to pick is, am, are or was, were!');
            }}
            className={`px-5 py-3 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
              activeTab === 'auxiliary'
                ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
            }`}
          >
            <span>⚡</span>
            <span>2. सहायक क्रियाएँ (is / am / are)</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('voice');
              setAvatarState('listening');
              setAvatarHindiMessage('अब माइक दबाकर इस वाक्य को अपनी आवाज में दोहराएँ!');
              setAvatarEnglishMessage('Now tap the microphone and speak this sentence aloud!');
            }}
            className={`px-5 py-3 rounded-full font-black text-sm sm:text-base flex items-center gap-2 transition-all border-2 ${
              activeTab === 'voice'
                ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
            }`}
          >
            <span>🎙️</span>
            <span>3. आवाज से बोलें (Voice Repeat)</span>
          </button>
        </div>
      </div>

      {/* Golden Rules Spotlight Bar */}
      <div className="bg-gradient-to-r from-coral-500 to-sunshine-500 text-white p-5 rounded-[28px] shadow-card border-2 border-ink-900/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-black text-2xl shrink-0">
            📖
          </div>
          <div>
            <span className="text-[11px] uppercase font-black tracking-wider bg-ink-900/25 px-2.5 py-0.5 rounded-full">
              Rapidex &amp; Wren-Martin Method
            </span>
            <h3 className="text-lg font-black mt-1">
              अंग्रेजी व्याकरण के 22 सुनहरे नियम (Golden Rules)
            </h3>
            <p className="text-xs text-white/95 font-semibold">
              5 साल के बच्चे की तरह शुरू करें: Noun, Pronoun, A vs An, Tenses, Modals!
            </p>
          </div>
        </div>
        <Link
          href="/grammar"
          className="px-6 py-3 bg-white text-ink-900 hover:bg-sunshine-200 rounded-full font-black text-sm shrink-0 flex items-center gap-1.5 shadow-tactile border-2 border-ink-900 transition-all"
        >
          22 नियम सीखें <ArrowRight className="w-4 h-4 text-coral-600" />
        </Link>
      </div>

      {/* Interactive Aarti Didi Avatar Stage */}
      <AartiDidiAvatar
        state={avatarState}
        messageHindi={avatarHindiMessage}
        messageEnglish={avatarEnglishMessage}
        size="medium"
        className="my-2"
      />

      {/* TAB 1: SVO SENTENCE BUILDER */}
      {activeTab === 'svo' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <span className="px-4 py-1.5 rounded-full bg-white border-2 border-ink-900/10 text-sm font-black">
              वाक्य {svoIdx + 1} / {SVO_CHALLENGES.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
                  const prev = (svoIdx - 1 + SVO_CHALLENGES.length) % SVO_CHALLENGES.length;
                  setSvoIdx(prev);
                  setIsAutoAdvancing(false);
                  setAvatarState('idle');
                }}
                className="!min-h-[46px] !min-w-[46px] p-2.5 rounded-full bg-white border-2 border-ink-900/15 hover:bg-sunshine-100 flex items-center justify-center"
                aria-label="Previous Sentence"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNextSVO}
                className="!min-h-[46px] !min-w-[46px] p-2.5 rounded-full bg-white border-2 border-ink-900/15 hover:bg-sunshine-100 flex items-center justify-center"
                aria-label="Next Sentence"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <SentenceBuilderWidget
            key={currentSVO.id}
            exercise={currentSVO}
            onSuccess={handleSVOSuccess}
            onMistake={handleSVOMistake}
            isAutoAdvancing={isAutoAdvancing}
          />

          {isAutoAdvancing && (
            <div className="p-4 rounded-full bg-cobalt-500 text-white flex items-center justify-between shadow-tactile animate-fadeIn px-6">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 animate-spin text-sunshine-300" />
                <span className="font-black text-base">
                  शाबाश! बिल्कुल सही वाक्य! अगला प्रश्न अपने आप आ रहा है...
                </span>
              </div>
              <button
                onClick={goToNextSVO}
                className="!min-h-[40px] px-4 py-1.5 rounded-full bg-sunshine-400 text-ink-900 font-black text-sm hover:bg-sunshine-300 flex items-center gap-1 shrink-0"
              >
                <span>तुरंत अगला वाक्य</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <div
            className={`p-6 rounded-[28px] border-2 space-y-3 ${
              highContrast
                ? 'bg-slate-900 border-cyan-400 text-white'
                : 'bg-lavender-100 border-lavender-300 text-ink-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cobalt-600" />
              <h4 className="text-lg font-black">
                दीदी का नियम: अंग्रेजी वाक्य का स्वर्णिम सूत्र (Golden Rule)
              </h4>
            </div>
            <p className="text-base font-bold leading-relaxed">
              हिंदी में हम कहते हैं: <em>&ldquo;मैं (Subject) + सेब (Object) + खाता हूँ (Verb)&rdquo;</em>।<br />
              लेकिन अंग्रेजी में क्रिया (Verb) बीच में आती है:{' '}
              <strong className="text-cobalt-700">
                &ldquo;I (Subject) + eat (Verb) + apples (Object)&rdquo;
              </strong>!
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: AUXILIARY VERBS (Template 1 Quiz Card Feel!) */}
      {activeTab === 'auxiliary' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <span className="px-4 py-1.5 rounded-full bg-white border-2 border-ink-900/10 text-sm font-black">
              अभ्यास {auxIdx + 1} / {AUXILIARY_DRILLS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
                  const prev = (auxIdx - 1 + AUXILIARY_DRILLS.length) % AUXILIARY_DRILLS.length;
                  setAuxIdx(prev);
                  setSelectedAuxOption(null);
                  setAuxFeedback(null);
                  setAuxVoiceTranscribed('');
                  setIsAutoAdvancing(false);
                  setAvatarState('idle');
                }}
                className="!min-h-[46px] !min-w-[46px] p-2.5 rounded-full bg-white border-2 border-ink-900/15 hover:bg-sunshine-100 flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNextAux}
                className="!min-h-[46px] !min-w-[46px] p-2.5 rounded-full bg-white border-2 border-ink-900/15 hover:bg-sunshine-100 flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 ${
              highContrast
                ? 'bg-slate-950 border-cyan-400 text-white'
                : 'bg-gradient-to-b from-white via-sunshine-50/60 to-white border-ink-900/15 shadow-card'
            }`}
          >
            <div className="space-y-3 text-center">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sunshine-300 text-ink-900">
                Choose the correct auxiliary verb
              </span>
              <div className="flex flex-col items-center justify-center gap-3">
                <h3 className="text-2xl sm:text-4xl font-black">
                  {currentAux.sentencePrompt}
                </h3>
                <p className="text-lg font-bold text-tealbrand-700">
                  🇮🇳 {currentAux.sentenceHindi}
                </p>
                <SpeechPlayer
                  text={currentAux.sentencePrompt.replace('___', currentAux.targetWord)}
                  lang="en-IN"
                  label="वाक्य सुनें • Listen"
                  className="!min-h-[44px] !px-4 !py-2 !text-xs"
                />
              </div>
            </div>

            <div className="p-4 rounded-[24px] bg-lavender-100 border-2 border-lavender-300 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-black uppercase tracking-wider text-cobalt-700 flex items-center gap-1.5 justify-center sm:justify-start">
                  <Mic className="w-3.5 h-3.5" />
                  <span>आवाज से बोलकर उत्तर दें (Speak Option):</span>
                </span>
                <p className="text-sm font-bold text-ink-900/80">
                  माइक दबाकर सही शब्द बोलें (उदा. &ldquo;{currentAux.targetWord}&rdquo;) — बोलते ही ऑटो-चेक होगा!
                </p>
                {auxVoiceTranscribed && (
                  <p className="text-xs font-black text-emerald-700">
                    पहचाना गया: &ldquo;{auxVoiceTranscribed}&rdquo;
                  </p>
                )}
              </div>

              <WhatsAppVoiceButton
                onSpeechRecognized={handleAuxVoiceSpeech}
                lang="en-IN"
                size="small"
                label="बोलने के लिए दबाएं"
                disabled={isAutoAdvancing}
              />
            </div>

            <div className="space-y-2.5">
              <span className="block text-center text-xs font-black opacity-65 uppercase tracking-wider">
                या सही शब्द चुनें (Tap to Select):
              </span>
              <div className="grid grid-cols-3 gap-4 pt-1 max-w-xl mx-auto">
                {currentAux.options.map((opt) => {
                  const isSelected = selectedAuxOption === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectAuxOption(opt)}
                      disabled={isAutoAdvancing}
                      className={`min-h-[64px] py-4 px-6 rounded-full font-black text-2xl border-2 transition-all hover:-translate-y-0.5 active:translate-y-0.5 touch-target ${
                        isSelected
                          ? opt.toLowerCase() === currentAux.targetWord.toLowerCase()
                            ? 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile ring-4 ring-sunshine-200'
                            : 'bg-coral-500 text-white border-ink-900 ring-4 ring-coral-200'
                          : highContrast
                          ? 'bg-slate-900 text-white border-slate-700'
                          : 'bg-white text-ink-900 border-ink-900/15 hover:bg-sunshine-100 shadow-sm'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {auxFeedback && (
              <div
                className={`p-5 rounded-[24px] border-2 animate-fadeIn ${
                  auxFeedback.isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-blush-100 border-coral-400 text-ink-900'
                }`}
              >
                <div className="flex items-center gap-2 font-black text-lg">
                  {auxFeedback.isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : (
                    <HelpCircle className="w-6 h-6 text-coral-500" />
                  )}
                  <span>{auxFeedback.message}</span>
                </div>
              </div>
            )}

            {isAutoAdvancing && (
              <div className="p-4 rounded-full bg-cobalt-500 text-white flex items-center justify-between shadow-tactile animate-fadeIn px-6">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 animate-spin text-sunshine-300" />
                  <span className="font-black text-base">शाबाश! अगला अभ्यास अपने आप आ रहा है...</span>
                </div>
                <button
                  onClick={goToNextAux}
                  className="!min-h-[40px] px-4 py-1.5 rounded-full bg-sunshine-400 text-ink-900 font-black text-sm hover:bg-sunshine-300 flex items-center gap-1 shrink-0"
                >
                  <span>तुरंत आगे बढ़ें</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: VOICE REPEAT */}
      {activeTab === 'voice' && (
        <div className="space-y-6">
          <div
            className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 ${
              highContrast
                ? 'bg-slate-950 border-emerald-400 text-white'
                : 'bg-white border-ink-900/15 shadow-card'
            }`}
          >
            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                1. पहले दीदी को सुनें (Listen to Didi):
              </span>
              <div className="p-5 rounded-[24px] bg-sunshine-100 border-2 border-sunshine-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-ink-900">
                    &ldquo;{currentSVO.targetSentence}&rdquo;
                  </h3>
                  <p className="text-base font-extrabold text-tealbrand-700 mt-1">
                    🇮🇳 {currentSVO.hindiSentence}
                  </p>
                  <p className="text-xs text-ink-900/65 font-mono font-bold mt-0.5">
                    उच्चारण: {currentSVO.phoneticHindi}
                  </p>
                </div>

                <SpeechPlayer
                  text={currentSVO.targetSentence}
                  label="दीदी से सुनें (Listen)"
                  lang="en-IN"
                  femaleVoice={true}
                  size="large"
                  className="shrink-0"
                />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <span className="text-xs font-black uppercase tracking-wider text-cobalt-700">
                2. अब माइक दबाकर दोहराएँ (Tap &amp; Speak into Microphone):
              </span>

              <textarea
                rows={2}
                value={spokenAttempt}
                onChange={(e) => setSpokenAttempt(e.target.value)}
                placeholder="यहाँ दोहराकर बोलें या लिखें... (उदा. I eat fresh apples)"
                className={`w-full p-4 rounded-2xl border-2 text-lg font-bold focus:outline-none focus:ring-4 ${
                  highContrast
                    ? 'bg-slate-950 border-white text-white focus:ring-emerald-400'
                    : 'bg-cream-50 border-ink-900/15 focus:border-cobalt-500 focus:ring-cobalt-100'
                }`}
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <WhatsAppVoiceButton
                    onSpeechRecognized={(spoken) => {
                      setSpokenAttempt(spoken);
                      handleEvaluateVoice(spoken);
                    }}
                    disabled={isEvaluatingVoice}
                  />
                  <span className="text-sm font-black opacity-80">
                    माइक दबाकर बोलें (Tap to Speak)
                  </span>
                </div>

                <button
                  onClick={() => handleEvaluateVoice()}
                  disabled={isEvaluatingVoice || !spokenAttempt.trim()}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
                    isEvaluatingVoice || !spokenAttempt.trim()
                      ? 'opacity-40 cursor-not-allowed bg-cream-300 text-ink-900/50'
                      : highContrast
                      ? 'bg-amber-400 text-black hover:bg-amber-300'
                      : 'bg-ink-900 text-white hover:bg-cobalt-600 shadow-tactile'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{isEvaluatingVoice ? 'जाँच रहे हैं...' : 'मेरी आवाज जाँचें (Check Voice)'}</span>
                </button>
              </div>
            </div>

            {voiceEvaluation && (
              <div
                className={`p-6 rounded-[24px] border-2 space-y-4 animate-fadeIn ${
                  voiceEvaluation.isSuccess
                    ? 'bg-emerald-50 border-emerald-400 text-ink-900'
                    : 'bg-sunshine-50 border-sunshine-400 text-ink-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-lg ${
                        voiceEvaluation.accuracy >= 75 ? 'bg-tealbrand-500' : 'bg-coral-500'
                      }`}
                    >
                      {voiceEvaluation.accuracy}%
                    </div>
                    <div>
                      <h4 className="text-lg font-black">
                        Clarity Score: {voiceEvaluation.accuracy}% Match
                      </h4>
                      <p className="text-sm font-bold opacity-85">
                        {voiceEvaluation.feedbackHindi}
                      </p>
                    </div>
                  </div>

                  {voiceEvaluation.isSuccess && (
                    <span className="px-3.5 py-1.5 rounded-full bg-sunshine-400 text-ink-900 font-black text-xs flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      +15 Points
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {voiceEvaluation.wordStatus?.map((w: any, idx: number) => (
                    <span
                      key={idx}
                      className={`px-3.5 py-1 rounded-full text-sm font-black border ${
                        w.matched
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                          : 'bg-blush-100 text-coral-600 border-coral-300'
                      }`}
                    >
                      {w.matched ? '✓' : '✗'} {w.word}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Transition Banner */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 flex flex-col sm:flex-row items-center justify-between gap-6 transition-all ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-cobalt-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="space-y-1 text-center sm:text-left">
          <span className="px-3.5 py-1 rounded-full text-xs font-black bg-white/20 uppercase tracking-wider">
            Next Milestone &bull; अगला कदम
          </span>
          <h3 className="text-2xl font-black">
            Ready for Everyday Conversations? (Level 1)
          </h3>
          <p className="text-base text-white/90 max-w-xl font-semibold">
            बुनियादी व्याकरण समझने के बाद अब सब्जी मंडी, डॉक्टर क्लिनिक और रिश्तेदारों के WhatsApp संदेशों में अभ्यास करें!
          </p>
        </div>

        <Link
          href="/scenarios"
          className="px-7 py-4 rounded-full bg-sunshine-400 text-ink-900 hover:bg-sunshine-300 font-black text-base min-h-[54px] flex items-center gap-2 shadow-tactile border-2 border-ink-900 shrink-0"
        >
          <span>Start Level 1 Conversations</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
