'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  Mic,
  Languages,
} from 'lucide-react';
import AartiDidiAvatar, { AvatarState } from '@/components/AartiDidiAvatar';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SpeechPlayer from '@/components/SpeechPlayer';
import SectionSubNav from '@/components/SectionSubNav';
import { ClassroomDeskBanner, Pushpin, MaskingTape } from '@/components/PlayfulIllustrations';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export default function VoiceRoomPage() {
  const { highContrast } = useAccessibility();

  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [avatarHindi, setAvatarHindi] = useState(
    'नमस्ते! बिना किसी झिझक के माइक दबाकर बोलिए। मैं आपकी हर गलती प्यार से समझाऊँगी!'
  );
  const [avatarEnglish, setAvatarEnglish] = useState(
    'Hello! Speak freely using the microphone. I am here to guide you with warmth.'
  );

  const [isProcessing, setIsProcessing] = useState(false);
  const [conversation, setConversation] = useState<
    Array<{
      sender: 'user' | 'didi';
      english: string;
      hindi: string;
      phoneticHindi?: string;
      isCorrection?: boolean;
    }>
  >([
    {
      sender: 'didi',
      english: 'Namaste! Tap the big mic below and speak in Hindi or English.',
      hindi: 'नमस्ते! नीचे दिए गए बड़े माइक को दबाकर हिंदी या अंग्रेजी में बोलिए।',
      phoneticHindi: 'नमस्ते! टैप द बिग माइक बिलो एंड स्पीक इन हिंदी और इंग्लिश।',
    },
  ]);

  const handleVoiceInput = async (transcript: string) => {
    if (!transcript.trim()) return;

    setAvatarState('listening');
    setIsProcessing(true);

    setConversation((prev) => [
      ...prev,
      {
        sender: 'user',
        english: transcript,
        hindi: 'आपने बोला (Your Voice)',
      },
    ]);

    try {
      const res = await fetch('/api/translate-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          hindiText: transcript,
          userAttempt: transcript,
          targetEnglish: transcript,
        }),
      });

      const data = await res.json();
      if (data.success && data.verification) {
        const ver = data.verification;
        setAvatarState('cheering');
        setAvatarHindi(ver.mentorAdviceHindi || ver.encouragingMessageHindi || 'बहुत सुंदर प्रयास! आरती दीदी को गर्व है!');
        setAvatarEnglish(ver.idealEnglish || ver.correctSentence || transcript);

        setConversation((prev) => [
          ...prev,
          {
            sender: 'didi',
            english: ver.idealEnglish || ver.correctSentence || transcript,
            hindi: ver.mentorAdviceHindi || ver.encouragingMessageHindi || 'शाबाश! ऐसे ही अभ्यास करते रहिए।',
            phoneticHindi: ver.phoneticHindi,
            isCorrection: true,
          },
        ]);
      } else {
        setAvatarState('speaking');
        setAvatarHindi(`शाबाश! आपने बोला: "${transcript}"। अब इसे मेरे साथ दोहराएँ।`);
        setConversation((prev) => [
          ...prev,
          {
            sender: 'didi',
            english: transcript,
            hindi: `बहुत अच्छा प्रयास! रोज़ाना बोलने से झिझक मिटती है।`,
          },
        ]);
      }
    } catch (err) {
      setAvatarState('speaking');
      setAvatarHindi('बहुत अच्छा प्रयास! चलिए अगला वाक्य बोलकर देखते हैं।');
    } finally {
      setIsProcessing(false);
    }
  };

  const quickPrompts = [
    {
      title: 'सब्जी मंडी (Vegetables)',
      prompt: 'भैया, ताज़े टमाटर क्या भाव दिए?',
      bg: 'bg-sunshine-100 border-ink-900 hover:bg-sunshine-200',
      pin: 'red' as const,
    },
    {
      title: 'डॉक्टर क्लिनिक (Doctor)',
      prompt: 'डॉक्टर साहब, कल से सिर में दर्द है।',
      bg: 'bg-blush-100 border-ink-900 hover:bg-blush-200',
      pin: 'blue' as const,
    },
    {
      title: 'स्कूल पीटीएम (School PTM)',
      prompt: 'मेरा बच्चा घर पर नियमित पढ़ता है।',
      bg: 'bg-lavender-100 border-ink-900 hover:bg-lavender-200',
      pin: 'yellow' as const,
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Section Sub-Navigation: Voice Hero + Translate & Fix + Roleplay Simulator */}
      <SectionSubNav section="speak" />

      {/* ACTUAL CLASSROOM VOICE STUDIO (Chalkboard + Didi + Hero Mic Desk) */}
      <div
        className={`rounded-[36px] border-[3px] overflow-hidden shadow-tactile-lg ${
          highContrast ? 'bg-slate-950 border-amber-400' : 'bg-cream-50 border-ink-900'
        }`}
      >
        {/* Chalkboard Wall Stage */}
        <div className={`p-6 sm:p-8 ${highContrast ? 'bg-slate-900 text-white' : 'bg-chalkboard-wall text-white'}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-dashed border-white/25">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-coral-500 text-white shadow-sm">
                <Mic className="w-3.5 h-3.5" />
                <span>VOICE HERO STUDIO &bull; दीदी से सीधी बातचीत</span>
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                आरती दीदी का वॉइस क्लासरूम
              </h1>
              <p className="text-base text-white/90 font-semibold">
                माइक दबाएँ, बेझिझक बोलें — न कोई परीक्षा, न कोई डर!
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/translate-coach"
                className="px-4 py-2.5 rounded-full bg-sunshine-400 text-ink-900 border-2 border-ink-900 font-black text-xs flex items-center gap-1.5 shadow-sm hover:bg-sunshine-300"
              >
                <Languages className="w-4 h-4" />
                <span>Translate &amp; Fix</span>
              </Link>
              <Link
                href="/classroom"
                className="px-4 py-2.5 rounded-full bg-white text-ink-900 border-2 border-ink-900 font-black text-xs flex items-center gap-1.5 shadow-sm hover:bg-cream-100"
              >
                <span>कक्षा (Classroom)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <AartiDidiAvatar
              state={avatarState}
              messageHindi={avatarHindi}
              messageEnglish={avatarEnglish}
              size="large"
            />
          </div>
        </div>

        <ClassroomDeskBanner />

        {/* Student Desk: Center-Stage Giant Voice Mic & Quick Flashcards */}
        <div className="p-6 sm:p-8 text-center space-y-6 bg-notebook-paper text-ink-900">
          <div className="max-w-xl mx-auto p-6 rounded-[28px] bg-gradient-to-b from-coral-50 via-sunshine-50 to-white border-[3px] border-ink-900 shadow-tactile space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-coral-500 text-white text-xs font-black">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HERO VOICE MIC &bull; बोलने के लिए दबाएँ</span>
            </div>

            <div className="pt-2 flex flex-col items-center justify-center">
              <div className="p-3 rounded-full bg-tealbrand-50 ring-8 ring-tealbrand-100">
                <WhatsAppVoiceButton
                  lang="en-IN"
                  size="large"
                  onSpeechRecognized={handleVoiceInput}
                />
              </div>
              <p className="text-base sm:text-lg font-black text-chalkboard-800 mt-3">
                {isProcessing ? 'आरती दीदी सुन रही हैं... (Processing)' : '🎙️ माइक दबाकर बोलिए (Tap to Speak)'}
              </p>
              <p className="text-xs font-bold opacity-70 max-w-sm">
                हिंदी या अंग्रेजी में कुछ भी बोलिए, दीदी सही अंग्रेजी और उच्चारण सिखाएँगी।
              </p>
            </div>
          </div>

          {/* Pinned Practice Topic Cards */}
          <div className="pt-4 border-t-2 border-ink-900/10 space-y-3">
            <p className="text-xs font-black uppercase tracking-wider opacity-65 text-left">
              📌 या इनमें से किसी विषय पर टैप करके अभ्यास करें (Tap a Pinned Prompt):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {quickPrompts.map((qp, i) => (
                <button
                  key={i}
                  onClick={() => handleVoiceInput(qp.prompt)}
                  className={`relative min-h-[72px] p-4 pt-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-center shadow-sm ${
                    highContrast ? 'bg-slate-800 border-white text-white' : qp.bg
                  }`}
                >
                  <Pushpin color={qp.pin} className="absolute -top-3 right-4 !w-6 !h-6" />
                  <span className="text-xs font-black text-cobalt-700">{qp.title}</span>
                  <span className="text-xs font-bold opacity-85 truncate mt-1">
                    &ldquo;{qp.prompt}&rdquo;
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notebook Transcript Log */}
      <div className="bg-notebook-paper rounded-[32px] border-[3px] border-ink-900 p-6 sm:p-8 shadow-card space-y-4 relative">
        <MaskingTape className="absolute -top-3 left-10 -rotate-3" />
        <h3 className="text-sm font-black uppercase tracking-wider text-ink-900/75 flex items-center gap-1.5">
          <MessageCircle className="w-4 h-4 text-coral-500" />
          आज की बातचीत का रिकॉर्ड (Classroom Notebook Transcript):
        </h3>

        <div className="space-y-3">
          {conversation.map((msg, i) => (
            <div
              key={i}
              className={`p-5 rounded-[24px] border-2 space-y-2 transition-all ${
                msg.sender === 'user'
                  ? 'bg-sunshine-100 border-ink-900 ml-6 sm:ml-12 text-ink-900'
                  : 'bg-white border-ink-900 mr-6 sm:mr-12 text-ink-900 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider opacity-75">
                  {msg.sender === 'user' ? '👤 आपने बोला (You)' : '👩‍🏫 आरती दीदी (Aarti Didi)'}
                </span>
                <SpeechPlayer
                  text={msg.english}
                  lang="en-IN"
                  label="आवाज़ सुनें"
                  className="!text-xs !py-1 !px-3.5 !min-h-[38px]"
                />
              </div>

              <p className="text-lg font-black">{msg.english}</p>
              {msg.phoneticHindi && (
                <p className="text-xs font-mono font-bold text-cobalt-600">
                  उच्चारण: {msg.phoneticHindi}
                </p>
              )}
              <p className="text-sm opacity-80 font-bold">{msg.hindi}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
