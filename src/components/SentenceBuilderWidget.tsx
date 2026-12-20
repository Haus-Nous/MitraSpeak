'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, HelpCircle, Mic } from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import { SVOExercise } from '@/lib/level0-curriculum';

interface SentenceBuilderWidgetProps {
  exercise: SVOExercise;
  onSuccess?: (sentence: string) => void;
  onMistake?: (hint: string) => void;
  isAutoAdvancing?: boolean;
  className?: string;
}

export default function SentenceBuilderWidget({
  exercise,
  onSuccess,
  onMistake,
  isAutoAdvancing = false,
  className = '',
}: SentenceBuilderWidgetProps) {
  const { highContrast } = useAccessibility();

  const [availableTokens, setAvailableTokens] = useState<
    Array<{ id: string; text: string; role: string; roleHindi: string; color: string }>
  >(() => [...exercise.tokens].sort(() => Math.random() - 0.5));

  const [placedTokens, setPlacedTokens] = useState<
    Array<{ id: string; text: string; role: string; roleHindi: string; color: string }>
  >([]);

  const [voiceTranscribed, setVoiceTranscribed] = useState('');
  const [evaluation, setEvaluation] = useState<{
    checked: boolean;
    isCorrect: boolean;
    message: string;
    explanationHindi: string;
  } | null>(null);

  useEffect(() => {
    setAvailableTokens([...exercise.tokens].sort(() => Math.random() - 0.5));
    setPlacedTokens([]);
    setEvaluation(null);
    setVoiceTranscribed('');
  }, [exercise.id]);

  const normalize = (str: string) =>
    str.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();

  const evaluateSentence = (sentence: string) => {
    const cleanUser = normalize(sentence);
    const cleanTarget = normalize(exercise.targetSentence);

    let isCorrect = cleanUser === cleanTarget;
    if (!isCorrect) {
      const userAlt = cleanUser.replace(/\bhe\b/g, 'she');
      const targetAlt = cleanTarget.replace(/\bhe\b/g, 'she');
      if (userAlt === targetAlt) isCorrect = true;
    }

    if (isCorrect) {
      setEvaluation({
        checked: true,
        isCorrect: true,
        message: 'अरे वाह! बहुत अच्छा! बिल्कुल सही वाक्य!',
        explanationHindi: exercise.ruleExplanationHindi,
      });
      if (onSuccess) onSuccess(sentence);
    } else {
      setEvaluation({
        checked: true,
        isCorrect: false,
        message: 'थोड़ी सी गड़बड़ है जी! चलिए दोबारा जमाते हैं या बोलकर कोशिश करते हैं।',
        explanationHindi: exercise.hintHindi,
      });
      if (onMistake) onMistake(exercise.hintHindi);
    }
  };

  const handleSelectWord = (token: (typeof availableTokens)[0]) => {
    const nextAvailable = availableTokens.filter((t) => t.id !== token.id);
    const nextPlaced = [...placedTokens, token];
    setAvailableTokens(nextAvailable);
    setPlacedTokens(nextPlaced);

    if (nextPlaced.length === exercise.tokens.length) {
      const constructed = nextPlaced.map((t) => t.text).join(' ').trim();
      evaluateSentence(constructed);
    } else {
      setEvaluation(null);
    }
  };

  const handleRemoveWord = (token: (typeof placedTokens)[0]) => {
    setPlacedTokens((prev) => prev.filter((t) => t.id !== token.id));
    setAvailableTokens((prev) => [...prev, token]);
    setEvaluation(null);
  };

  const handleReset = () => {
    setAvailableTokens([...exercise.tokens].sort(() => Math.random() - 0.5));
    setPlacedTokens([]);
    setEvaluation(null);
    setVoiceTranscribed('');
  };

  const handleCheck = () => {
    const constructedSentence = placedTokens.map((t) => t.text).join(' ').trim();
    evaluateSentence(constructedSentence);
  };

  const handleSpeechRecognized = (transcript: string) => {
    setVoiceTranscribed(transcript);
    const cleanTranscript = normalize(transcript);
    const cleanTarget = normalize(exercise.targetSentence);

    let isMatch = cleanTranscript === cleanTarget;
    if (!isMatch) {
      const userAlt = cleanTranscript.replace(/\bhe\b/g, 'she');
      const targetAlt = cleanTarget.replace(/\bhe\b/g, 'she');
      if (userAlt === targetAlt) isMatch = true;
    }

    if (!isMatch) {
      const targetWords = cleanTarget.split(' ');
      const matched = targetWords.filter((w) => cleanTranscript.includes(w));
      if (
        targetWords.length > 0 &&
        matched.length >= targetWords.length - 1 &&
        cleanTranscript.length >= cleanTarget.length * 0.6
      ) {
        isMatch = true;
      }
    }

    if (isMatch) {
      const correctOrderTokens = [
        ...exercise.tokens.filter((t) => t.role === 'subject'),
        ...exercise.tokens.filter((t) => t.role === 'auxiliary'),
        ...exercise.tokens.filter((t) => t.role === 'verb'),
        ...exercise.tokens.filter((t) => t.role === 'object'),
      ];
      setPlacedTokens(correctOrderTokens.length > 0 ? correctOrderTokens : exercise.tokens);
      setAvailableTokens([]);
      evaluateSentence(exercise.targetSentence);
    } else {
      setEvaluation({
        checked: true,
        isCorrect: false,
        message: `सुना गया: "${transcript}" — थोड़ा सा ध्यान दीजिए!`,
        explanationHindi: exercise.hintHindi,
      });
      if (onMistake) onMistake(exercise.hintHindi);
    }
  };

  const constructedString = placedTokens.map((t) => t.text).join(' ');

  return (
    <div
      className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 transition-all ${
        highContrast
          ? 'bg-slate-950 border-amber-400 text-white'
          : 'bg-white border-ink-900/15 shadow-card text-ink-900'
      } ${className}`}
    >
      {/* Header Formula Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-cream-200 pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-lavender-100 text-cobalt-700 border border-lavender-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SVO Formula: [Subject] + [Verb] + [Object]</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black">
            शब्द जोड़ें या सीधे बोलें (Speak or Build Sentence)
          </h3>
        </div>

        <button
          onClick={handleReset}
          className="!min-h-[44px] px-4 py-2 rounded-full border-2 border-ink-900/15 bg-cream-50 hover:bg-sunshine-100 text-sm font-black flex items-center gap-1.5 self-start sm:self-auto transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset • दोबारा जमाएँ</span>
        </button>
      </div>

      {/* Target Hindi Sentence Card */}
      <div
        className={`p-5 sm:p-6 rounded-[24px] border-2 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          highContrast
            ? 'bg-slate-900 border-white text-white'
            : 'bg-gradient-to-br from-sunshine-100 via-cream-50 to-tealbrand-50 border-sunshine-400'
        }`}
      >
        <div className="space-y-1.5 flex-1">
          <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-sunshine-400 text-ink-900">
            हिंदी वाक्य (Speak or Build this):
          </span>
          <div className="text-2xl sm:text-3xl font-black">
            &ldquo;{exercise.hindiSentence}&rdquo;
          </div>
          <p className="text-sm font-bold text-tealbrand-700">
            सही उच्चारण: {exercise.phoneticHindi}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1 shrink-0 p-3 bg-white rounded-[22px] border-2 border-ink-900/10 shadow-sm">
          <WhatsAppVoiceButton
            onSpeechRecognized={handleSpeechRecognized}
            lang="en-IN"
            size="small"
            label="माइक दबाकर बोलें"
          />
          <span className="text-[11px] font-black text-tealbrand-700">
            बोलते ही ऑटो-चेक होगा
          </span>
        </div>
      </div>

      {voiceTranscribed && (
        <div className="px-4 py-2.5 rounded-full bg-lavender-100 border-2 border-lavender-300 flex items-center gap-2 text-sm font-black text-cobalt-700">
          <Mic className="w-4 h-4 animate-pulse" />
          <span>आपकी आवाज से पहचाना गया: &ldquo;{voiceTranscribed}&rdquo;</span>
        </div>
      )}

      {/* Sentence Drop Slot */}
      <div className="space-y-2">
        <label className="block text-sm font-black opacity-75">
          आपका वाक्य (Your Assembled Sentence) — शब्दों को हटाने के लिए उन पर टैप करें:
        </label>
        <div
          className={`min-h-[80px] p-4 rounded-[24px] border-2 border-dashed flex flex-wrap items-center gap-2.5 transition-all ${
            placedTokens.length === 0
              ? 'border-ink-900/20 bg-cream-50 text-ink-900/50'
              : evaluation?.isCorrect
              ? 'border-emerald-500 bg-emerald-50'
              : 'border-cobalt-400 bg-lavender-50'
          }`}
        >
          {placedTokens.length === 0 ? (
            <span className="text-base font-bold italic opacity-70 mx-auto py-2">
              👇 नीचे दिए गए रंगीन शब्दों पर टैप करें या ऊपर माइक दबाकर सीधे अंग्रेजी में बोलें...
            </span>
          ) : (
            placedTokens.map((token) => (
              <button
                key={token.id}
                onClick={() => handleRemoveWord(token)}
                className={`px-5 py-2.5 rounded-full font-black text-lg border-2 shadow-tactile transition-all hover:scale-95 active:scale-90 flex items-center gap-2 ${token.color}`}
                title="हटाने के लिए टैप करें"
              >
                <span>{token.text}</span>
                <span className="text-[11px] font-black opacity-70">✕</span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Available Word Bank */}
      <div className="space-y-2">
        <label className="block text-sm font-black opacity-75">
          उपलब्ध शब्द (Available Words) — जोड़ने के लिए टैप करें:
        </label>
        <div className="flex flex-wrap gap-3 p-4 bg-cream-100 rounded-[24px] border-2 border-ink-900/10 min-h-[72px] items-center">
          {availableTokens.length === 0 ? (
            <span className="text-sm font-bold opacity-60 italic">
              सभी शब्द वाक्य में आ चुके हैं।
            </span>
          ) : (
            availableTokens.map((token) => (
              <button
                key={token.id}
                onClick={() => handleSelectWord(token)}
                className={`px-5 py-2.5 rounded-full font-black text-lg border-2 shadow-tactile hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex flex-col items-center ${token.color}`}
              >
                <span>{token.text}</span>
                <span className="text-[10px] font-black opacity-80 uppercase">
                  {token.roleHindi}
                </span>
              </button>
            ))
          )}
        </div>
      </div>

      {evaluation && (
        <div
          className={`p-5 rounded-[24px] border-2 space-y-2 animate-fadeIn ${
            evaluation.isCorrect
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
              : 'bg-blush-100 border-coral-400 text-ink-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {evaluation.isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              ) : (
                <HelpCircle className="w-6 h-6 text-coral-500" />
              )}
              <h4 className="text-lg font-black">{evaluation.message}</h4>
            </div>

            {evaluation.isCorrect && (
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full text-xs font-black bg-sunshine-400 text-ink-900 shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  +20 Points
                </span>
                {isAutoAdvancing && (
                  <span className="px-3.5 py-1 rounded-full text-xs font-black bg-cobalt-500 text-white animate-pulse flex items-center gap-1">
                    <span>अगले प्रश्न पर जा रहे हैं... ⏩</span>
                  </span>
                )}
              </div>
            )}
          </div>
          <p className="text-sm font-bold opacity-85 pl-8">
            {evaluation.explanationHindi}
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
        {constructedString && (
          <SpeechPlayer
            text={constructedString}
            label="अपना वाक्य सुनें (Listen)"
            lang="en-IN"
            femaleVoice={true}
            size="normal"
          />
        )}

        <button
          onClick={handleCheck}
          disabled={placedTokens.length === 0}
          className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-2 transition-all ${
            placedTokens.length === 0
              ? 'opacity-40 cursor-not-allowed bg-cream-300 text-ink-900/50'
              : highContrast
              ? 'bg-amber-400 text-black hover:bg-amber-300'
              : 'bg-ink-900 text-white hover:bg-cobalt-600 shadow-tactile'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Check Sentence • वाक्य जाँचें</span>
        </button>
      </div>
    </div>
  );
}
