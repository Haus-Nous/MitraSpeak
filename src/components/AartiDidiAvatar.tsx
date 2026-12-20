'use client';

import React, { useState, useEffect } from 'react';
import SpeechPlayer from '@/components/SpeechPlayer';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export type AvatarState = 'idle' | 'speaking' | 'listening' | 'cheering' | 'explaining';

interface AartiDidiAvatarProps {
  state?: AvatarState;
  messageHindi?: string;
  messageEnglish?: string;
  onAudioPlay?: () => void;
  className?: string;
  size?: 'small' | 'medium' | 'large';
  showSpeechBubble?: boolean;
}

export default function AartiDidiAvatar({
  state = 'idle',
  messageHindi = 'नमस्ते जी! मैं आरती दीदी। चलिए मिलकर बिल्कुल शुरुआत से अंग्रेजी सीखते हैं!',
  messageEnglish = 'Namaste ji! I am Aarti Didi. Let us learn English from scratch together!',
  className = '',
  size = 'medium',
  showSpeechBubble = true,
}: AartiDidiAvatarProps) {
  const { highContrast } = useAccessibility();
  const [blinking, setBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 200);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    if (state !== 'speaking') {
      setMouthOpen(false);
      return;
    }
    const talkInterval = setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 180);
    return () => clearInterval(talkInterval);
  }, [state]);

  const sizeDimensions = {
    small: { container: 'w-24 h-24', svg: 96 },
    medium: { container: 'w-40 h-40 sm:w-48 sm:h-48', svg: 192 },
    large: { container: 'w-52 h-52 sm:w-60 sm:h-60', svg: 240 },
  }[size];

  const stateColors = {
    idle: 'ring-sunshine-400 bg-gradient-to-br from-sunshine-100 via-cream-50 to-tealbrand-100',
    speaking: 'ring-tealbrand-500 bg-gradient-to-br from-tealbrand-100 via-white to-sunshine-100 shadow-xl shadow-tealbrand-500/20',
    listening: 'ring-cobalt-500 bg-gradient-to-br from-lavender-100 via-white to-cobalt-100 shadow-xl shadow-cobalt-500/20',
    cheering: 'ring-coral-500 bg-gradient-to-br from-sunshine-200 via-blush-100 to-sunshine-100 shadow-xl shadow-sunshine-400/35',
    explaining: 'ring-cobalt-400 bg-gradient-to-br from-lavender-100 via-cream-50 to-sunshine-50 shadow-md',
  }[state];

  const stateBadges = {
    idle: { label: 'आरती दीदी • आपकी मेंटर', color: 'bg-ink-900 text-sunshine-300' },
    speaking: { label: 'दीदी बोल रही हैं • Speaking', color: 'bg-tealbrand-500 text-white animate-bounce' },
    listening: { label: 'दीदी सुन रही हैं • Listening', color: 'bg-cobalt-500 text-white' },
    cheering: { label: 'शाबाश! बहुत अच्छा! • Excellent!', color: 'bg-sunshine-400 text-ink-900 animate-pulse' },
    explaining: { label: 'दीदी समझा रही हैं • Explaining', color: 'bg-coral-500 text-white' },
  }[state];

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative group">
        {/* Decorative floating stars (Template 2 & 4 motif) */}
        <span className="absolute -top-2 -left-3 text-sunshine-400 text-lg select-none pointer-events-none">✦</span>
        <span className="absolute -top-3 -right-2 text-coral-400 text-base select-none pointer-events-none">★</span>

        {state === 'cheering' && (
          <div className="absolute -inset-4 pointer-events-none flex items-center justify-center">
            <span className="absolute -top-3 left-4 text-2xl animate-bounce">🌟</span>
            <span className="absolute -top-4 right-6 text-2xl animate-ping">🎉</span>
            <span className="absolute bottom-2 -left-4 text-xl animate-bounce">✨</span>
            <span className="absolute bottom-1 -right-3 text-xl animate-bounce">👏</span>
          </div>
        )}

        {state === 'listening' && (
          <div className="absolute -inset-3 rounded-full border-2 border-cobalt-400 animate-ping opacity-60 pointer-events-none" />
        )}

        {state === 'speaking' && (
          <div className="absolute -inset-2 rounded-full border-2 border-tealbrand-400 animate-pulse opacity-80 pointer-events-none" />
        )}

        <div
          className={`rounded-full p-2 ring-4 border-2 border-ink-900/15 transition-all duration-300 ${sizeDimensions.container} ${stateColors} flex items-center justify-center shadow-tactile overflow-hidden`}
        >
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-sm select-none"
            aria-label="Aarti Didi AI Avatar"
          >
            <defs>
              <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f3c299" />
                <stop offset="100%" stopColor="#d99b6c" />
              </linearGradient>
              <linearGradient id="sareeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00A8B5" />
                <stop offset="100%" stopColor="#008E9B" />
              </linearGradient>
              <linearGradient id="blouseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B57" />
                <stop offset="100%" stopColor="#E8503C" />
              </linearGradient>
            </defs>

            <circle cx="100" cy="85" r="54" fill="#1e1b18" />
            <circle cx="58" cy="80" r="7" fill="#FFCA3A" />
            <circle cx="62" cy="68" r="6" fill="#fef3c7" />
            <circle cx="70" cy="58" r="6" fill="#FFCA3A" />
            <circle cx="142" cy="80" r="7" fill="#FFCA3A" />
            <circle cx="138" cy="68" r="6" fill="#fef3c7" />
            <circle cx="130" cy="58" r="6" fill="#FFCA3A" />

            <path d="M40 185 Q100 155 160 185 L165 200 L35 200 Z" fill="url(#blouseGrad)" />
            <path
              d="M48 185 Q75 145 130 195 L155 200 L45 200 Z"
              fill="url(#sareeGrad)"
              stroke="#FFCA3A"
              strokeWidth="2.5"
            />
            <path d="M60 170 Q88 152 140 198" fill="none" stroke="#FFCA3A" strokeWidth="3" />

            <rect x="88" y="120" width="24" height="26" rx="6" fill="url(#skinGrad)" />
            <path d="M87 136 Q100 144 113 136" fill="none" stroke="#FFCA3A" strokeWidth="2.5" />

            <ellipse cx="100" cy="92" rx="38" ry="42" fill="url(#skinGrad)" />
            <path d="M62 82 Q100 50 138 82 Q100 66 62 82 Z" fill="#1e1b18" />
            <circle cx="100" cy="82" r="3.4" fill="#E8503C" />

            <path d="M76 86 Q86 82 93 86" fill="none" stroke="#292524" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M107 86 Q114 82 124 86" fill="none" stroke="#292524" strokeWidth="2.4" strokeLinecap="round" />

            {blinking ? (
              <>
                <path d="M77 96 Q85 101 93 96" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M107 96 Q115 101 123 96" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx="85" cy="95" rx="5.5" ry="4" fill="#ffffff" />
                <circle cx="85" cy="95" r="3.2" fill="#451a03" />
                <circle cx="86.5" cy="93.5" r="1.2" fill="#ffffff" />

                <ellipse cx="115" cy="95" rx="5.5" ry="4" fill="#ffffff" />
                <circle cx="115" cy="95" r="3.2" fill="#451a03" />
                <circle cx="116.5" cy="93.5" r="1.2" fill="#ffffff" />
              </>
            )}

            <circle cx="72" cy="106" r="6" fill="#FF6B57" opacity="0.28" />
            <circle cx="128" cy="106" r="6" fill="#FF6B57" opacity="0.28" />

            <path d="M99 98 Q100 106 97 108 Q100 110 103 108" fill="none" stroke="#b45309" strokeWidth="1.4" strokeLinecap="round" />

            {mouthOpen || state === 'speaking' ? (
              <path d="M90 116 Q100 128 110 116 Q100 120 90 116 Z" fill="#b91c1c" stroke="#991b1b" strokeWidth="1.2" />
            ) : state === 'cheering' ? (
              <path d="M86 114 Q100 128 114 114 Q100 119 86 114 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="1.4" />
            ) : (
              <path d="M90 116 Q100 123 110 116" fill="none" stroke="#991b1b" strokeWidth="2.5" strokeLinecap="round" />
            )}

            <circle cx="60" cy="105" r="2.5" fill="#FFCA3A" />
            <path d="M57 107 L63 107 L60 114 Z" fill="#d97706" />
            <circle cx="140" cy="105" r="2.5" fill="#FFCA3A" />
            <path d="M137 107 L143 107 L140 114 Z" fill="#d97706" />
          </svg>
        </div>

        <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span
            className={`px-3.5 py-1 rounded-full text-xs font-black shadow-tactile border-2 border-white ${stateBadges.color}`}
          >
            {stateBadges.label}
          </span>
        </div>
      </div>

      {showSpeechBubble && (
        <div
          className={`mt-7 w-full max-w-xl p-5 sm:p-6 rounded-[28px] border-2 transition-all relative ${
            highContrast
              ? 'bg-slate-900 border-amber-400 text-white'
              : 'bg-white border-ink-900/15 text-ink-900 shadow-card'
          }`}
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-inherit border-t-2 border-l-2 border-inherit rotate-45 transform" />

          <div className="space-y-3 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-cream-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-sunshine-400 text-ink-900 font-black text-xs">
                  दीदी
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-tealbrand-700">
                  Aarti Didi Speaks • आरती दीदी
                </span>
              </div>

              <div className="flex items-center gap-2">
                <SpeechPlayer
                  text={messageHindi}
                  label="हिंदी सुनें"
                  lang="hi-IN"
                  femaleVoice={true}
                  className="!py-1.5 !px-3.5 !text-xs !min-h-[40px]"
                />
                <SpeechPlayer
                  text={messageEnglish}
                  label="English"
                  lang="en-IN"
                  femaleVoice={true}
                  className="!py-1.5 !px-3.5 !text-xs !min-h-[40px] !bg-cobalt-500 hover:!bg-cobalt-600"
                />
              </div>
            </div>

            <p className="text-lg sm:text-xl font-black leading-relaxed">
              &ldquo;{messageHindi}&rdquo;
            </p>

            <p className="text-sm font-semibold opacity-70 italic">
              {messageEnglish}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
