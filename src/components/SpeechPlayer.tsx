'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, RotateCcw } from 'lucide-react';
import { useAccessibility } from './ui/AccessibilityProvider';

interface SpeechPlayerProps {
  text: string;
  label?: string;
  className?: string;
  size?: 'normal' | 'large';
  lang?: 'hi-IN' | 'en-IN' | 'auto';
  femaleVoice?: boolean;
}

export function pickIndianFemaleVoice(
  voices: SpeechSynthesisVoice[],
  isHindi: boolean,
  requireFemale = true
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const femaleIndianNames = [
    'lekha',
    'veena',
    'heera',
    'kalpana',
    'neerja',
    'swara',
    'sangeeta',
    'kavya',
    'priya',
    'aditi',
    'ananya',
    'geeta',
    'geetika',
    'google हिन्दी',
    'google hi',
  ];

  const maleNames = ['rishi', 'hemant', 'madhur', 'prabhat', 'male', 'guy', 'david', 'mark', 'george'];

  const p1 = voices.find((v) => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    const matchesLang = isHindi
      ? lang.startsWith('hi') || name.includes('hindi')
      : lang.startsWith('en-in') || (lang.startsWith('en') && name.includes('india'));
    const isFemale = femaleIndianNames.some((f) => name.includes(f));
    const isMale = maleNames.some((m) => name.includes(m));
    return matchesLang && isFemale && !isMale;
  });
  if (p1) return p1;

  const p2 = voices.find((v) => {
    const name = v.name.toLowerCase();
    const isFemale = femaleIndianNames.some((f) => name.includes(f));
    const isMale = maleNames.some((m) => name.includes(m));
    return isFemale && !isMale;
  });
  if (p2) return p2;

  const p3 = voices.find((v) => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    const matchesLang = isHindi ? lang.startsWith('hi') : lang.startsWith('en-in') || name.includes('india');
    const isMale = maleNames.some((m) => name.includes(m));
    return matchesLang && !isMale;
  });
  if (p3) return p3;

  const p4 = voices.find((v) => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    return lang.includes('in') || name.includes('india') || name.includes('hindi');
  });
  if (p4) return p4;

  return null;
}

export default function SpeechPlayer({
  text,
  label = 'Listen',
  className = '',
  size = 'normal',
  lang = 'auto',
  femaleVoice = true,
}: SpeechPlayerProps) {
  const { soundSpeed, highContrast } = useAccessibility();
  const [isPlaying, setIsPlaying] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const updateVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (available.length > 0) {
        setVoices(available);
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }, []);

  const speak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = soundSpeed;

    const hasDevanagari = /[\u0900-\u097F]/.test(text);
    const isHindi = lang === 'hi-IN' || (lang === 'auto' && hasDevanagari);

    utterance.lang = isHindi ? 'hi-IN' : 'en-IN';
    utterance.pitch = femaleVoice ? 1.15 : 1.05;

    const chosenVoice = pickIndianFemaleVoice(voices, isHindi, femaleVoice);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  const isLarge = size === 'large';

  return (
    <button
      onClick={speak}
      type="button"
      aria-label={`Listen to Aarti Didi in Indian Accent: ${text}`}
      className={`inline-flex items-center justify-center gap-2 font-black rounded-full transition-all duration-150 active:translate-y-0.5 focus:outline-none focus:ring-4 ${
        highContrast
          ? 'bg-amber-400 text-black hover:bg-amber-300 focus:ring-amber-200 border-2 border-white'
          : 'bg-tealbrand-500 text-white hover:bg-tealbrand-600 focus:ring-tealbrand-200 shadow-tactile border-2 border-ink-900/10'
      } ${
        isLarge
          ? 'px-6 py-3.5 text-lg sm:text-xl min-h-[56px] min-w-[56px]'
          : 'px-4 py-2 text-sm sm:text-base min-h-[46px] min-w-[46px]'
      } ${className}`}
    >
      {isPlaying ? (
        <>
          <RotateCcw className={`animate-spin ${isLarge ? 'w-6 h-6' : 'w-4 h-4'}`} />
          <span>दीदी बोल रही हैं...</span>
        </>
      ) : (
        <>
          <Volume2 className={isLarge ? 'w-6 h-6' : 'w-4 h-4'} />
          {label && <span>{label}</span>}
        </>
      )}
    </button>
  );
}
