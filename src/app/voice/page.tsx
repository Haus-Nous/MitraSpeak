'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import AartiDidiAvatar, { AvatarState } from '@/components/AartiDidiAvatar';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SpeechPlayer from '@/components/SpeechPlayer';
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
        setAvatarHindi(ver.mentorAdviceHindi || 'बहुत सुंदर प्रयास! आरती दीदी को गर्व है!');
        setAvatarEnglish(ver.idealEnglish || transcript);

        setConversation((prev) => [
          ...prev,
          {
            sender: 'didi',
            english: ver.idealEnglish || transcript,
            hindi: ver.mentorAdviceHindi || 'शाबाश! ऐसे ही अभ्यास करते रहिए।',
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
      bg: 'bg-sunshine-100 border-sunshine-400 hover:bg-sunshine-200',
      badge: 'text-ink-900',
    },
    {
      title: 'डॉक्टर क्लिनिक (Doctor)',
      prompt: 'डॉक्टर साहब, कल से सिर में दर्द है।',
      bg: 'bg-blush-100 border-coral-300 hover:bg-blush-200',
      badge: 'text-coral-600',
    },
    {
      title: 'स्कूल पीटीएम (School PTM)',
      prompt: 'मेरा बच्चा घर पर नियमित पढ़ता है।',
      bg: 'bg-lavender-100 border-lavender-300 hover:bg-lavender-200',
      badge: 'text-cobalt-700',
    },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-gradient-to-r from-cobalt-500 to-tealbrand-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-sunshine-400 text-ink-900 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Voice Room &bull; दीदी से सीधी बातचीत</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              आरती दीदी का वॉइस रूम
            </h1>
            <p className="text-base sm:text-lg text-white/90 font-semibold">
              माइक दबाएँ, बेझिझक बोलें — न कोई परीक्षा, न कोई डर!
            </p>
          </div>

          <Link
            href="/classroom"
            className="px-5 py-3 rounded-full bg-white text-ink-900 border-2 border-ink-900/15 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-tactile hover:bg-sunshine-200 transition-all shrink-0"
          >
            <span>कक्षा में जाएँ (Classroom)</span>
            <ArrowRight className="w-4 h-4 text-cobalt-600" />
          </Link>
        </div>
      </div>

      {/* Centered Aarti Didi Avatar & Main Mic Section */}
      <div
        className={`p-6 sm:p-10 rounded-[32px] border-2 text-center space-y-6 ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-white border-ink-900/10 shadow-card'
        }`}
      >
        <div className="flex justify-center">
          <AartiDidiAvatar
            state={avatarState}
            messageHindi={avatarHindi}
            messageEnglish={avatarEnglish}
            size="large"
          />
        </div>

        <div className="pt-2 flex flex-col items-center justify-center space-y-3">
          <div className="p-3 rounded-full bg-tealbrand-50 ring-8 ring-tealbrand-100">
            <WhatsAppVoiceButton
              lang="en-IN"
              size="large"
              onSpeechRecognized={handleVoiceInput}
            />
          </div>
          <p className="text-sm sm:text-base font-black text-tealbrand-700">
            {isProcessing ? 'आरती दीदी सुन रही हैं... (Processing)' : '🎙️ माइक दबाकर बोलिए (Tap to Speak)'}
          </p>
          <p className="text-xs opacity-65 font-bold max-w-sm">
            हिंदी या अंग्रेजी में कुछ भी बोलिए, दीदी सही अंग्रेजी और उच्चारण सिखाएँगी।
          </p>
        </div>

        <div className="pt-5 border-t-2 border-cream-200 space-y-3">
          <p className="text-xs font-black uppercase tracking-wider opacity-60 text-left">
            या इनमें से किसी विषय पर बोलकर अभ्यास करें:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => handleVoiceInput(qp.prompt)}
                className={`min-h-[64px] p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-center ${
                  highContrast ? 'bg-slate-800 border-white text-white' : qp.bg
                }`}
              >
                <span className={`text-xs font-black ${highContrast ? 'text-amber-300' : qp.badge}`}>
                  {qp.title}
                </span>
                <span className="text-xs font-bold opacity-80 truncate mt-1">
                  &ldquo;{qp.prompt}&rdquo;
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Conversation History Card */}
      <div className="space-y-4">
        <h3 className="text-sm font-black uppercase tracking-wider opacity-70 flex items-center gap-1.5 px-1">
          <MessageCircle className="w-4 h-4 text-cobalt-500" />
          आज की बातचीत (Voice Transcript):
        </h3>

        <div className="space-y-3">
          {conversation.map((msg, i) => (
            <div
              key={i}
              className={`p-5 rounded-[28px] border-2 space-y-2 transition-all ${
                msg.sender === 'user'
                  ? 'bg-sunshine-100 border-sunshine-400 ml-6 sm:ml-12 text-ink-900'
                  : 'bg-white border-lavender-300 mr-6 sm:mr-12 text-ink-900 shadow-card'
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
