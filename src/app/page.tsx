'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  Mic,
  ArrowRight,
  Sparkles,
  HeartPulse,
  ShoppingBasket,
  Coffee,
  Users,
  Send,
  BookOpen,
  Flame,
  Award,
  CheckCircle2,
  Calendar,
  Volume2,
  LayoutDashboard,
} from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import AartiDidiAvatar, { AvatarState } from '@/components/AartiDidiAvatar';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import {
  Pushpin,
  MaskingTape,
  BinderRings,
  ClassroomDeskBanner,
  StudyBuddyDoodle,
} from '@/components/PlayfulIllustrations';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export default function HomePage() {
  const { highContrast } = useAccessibility();

  // Live user & progress summary for Learning Progress binder
  const [userName, setUserName] = useState<string>('Shanti Devi');
  const [streakCount, setStreakCount] = useState<number>(7);
  const [totalPoints, setTotalPoints] = useState<number>(640);
  const [level, setLevel] = useState<number>(4);
  const [todayMinutes, setTodayMinutes] = useState<number>(12);

  // Hero Voice Classroom live state
  const [avatarState, setAvatarState] = useState<AvatarState>('speaking');
  const [heroHindiMsg, setHeroHindiMsg] = useState(
    'नमस्ते जी! मेरी कक्षा में आपका स्वागत है। बस नीचे माइक दबाकर एक वाक्य बोलिए — हम साथ मिलकर सीखेंगे!'
  );
  const [heroEnglishMsg, setHeroEnglishMsg] = useState(
    'Namaste! Welcome to my classroom. Just tap the mic below and say a sentence — let us learn together!'
  );
  const [voiceReply, setVoiceReply] = useState<{
    spoken: string;
    idealEnglish: string;
    adviceHindi: string;
  } | null>(null);
  const [isCheckingVoice, setIsCheckingVoice] = useState(false);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
    const savedUser =
      typeof window !== 'undefined' && localStorage.getItem('user')
        ? JSON.parse(localStorage.getItem('user')!)
        : null;
    if (savedUser?.name) setUserName(savedUser.name);

    fetch('/api/progress', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.stats) {
          if (data.stats.userName) setUserName(data.stats.userName);
          if (typeof data.stats.streakCount === 'number') setStreakCount(data.stats.streakCount);
          if (typeof data.stats.totalPoints === 'number') setTotalPoints(data.stats.totalPoints);
          if (typeof data.stats.level === 'number') setLevel(data.stats.level);
          if (typeof data.stats.todayMinutesSpent === 'number') {
            setTodayMinutes(data.stats.todayMinutesSpent);
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleHeroVoice = async (transcript: string) => {
    if (!transcript.trim()) return;
    setAvatarState('listening');
    setIsCheckingVoice(true);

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
        setHeroHindiMsg(ver.encouragingMessageHindi || 'शाबाश! बहुत सुंदर प्रयास!');
        setHeroEnglishMsg(ver.correctSentence || transcript);
        setVoiceReply({
          spoken: transcript,
          idealEnglish: ver.correctSentence || transcript,
          adviceHindi: ver.encouragingMessageHindi || 'बहुत अच्छा बोला आपने!',
        });
      } else {
        setAvatarState('cheering');
        setHeroHindiMsg(`शाबाश! आपने बोला: "${transcript}"। चलिए इसे मेरे साथ दोहराएँ!`);
        setVoiceReply({
          spoken: transcript,
          idealEnglish: transcript,
          adviceHindi: 'बहुत सुंदर प्रयास! रोज़ बोलने से झिझक दूर होती है।',
        });
      }
    } catch {
      setAvatarState('speaking');
      setVoiceReply({
        spoken: transcript,
        idealEnglish: transcript,
        adviceHindi: 'बहुत अच्छा! अब हम अगले वाक्य का अभ्यास कर सकते हैं।',
      });
    } finally {
      setIsCheckingVoice(false);
    }
  };

  const scenarios = [
    {
      title: 'Buying Vegetables & Groceries',
      titleHindi: 'सब्जी मंडी और खरीदारी',
      slug: 'sabzi-mandi',
      icon: ShoppingBasket,
      tag: 'दैनिक जीवन',
      pinColor: 'red' as const,
      tilt: 'md:-rotate-1',
      cardBg: 'bg-sunshine-50 border-emerald-700',
      iconBg: 'bg-sunshine-400 text-ink-900',
      desc: 'Ask for fresh tomatoes, check prices per kilo, and get extra coriander.',
    },
    {
      title: 'Visiting the Doctor at Clinic',
      titleHindi: 'डॉक्टर क्लिनिक में बातचीत',
      slug: 'clinic-visit',
      icon: HeartPulse,
      tag: 'स्वास्थ्य',
      pinColor: 'blue' as const,
      tilt: 'md:rotate-1',
      cardBg: 'bg-blush-100 border-coral-500',
      iconBg: 'bg-coral-500 text-white',
      desc: 'Explain headache, fever, blood pressure, and dosage calmly in English.',
    },
    {
      title: 'Polite WhatsApp to Relatives',
      titleHindi: 'रिश्तेदारों को व्हाट्सएप संदेश',
      slug: 'whatsapp-relatives',
      icon: Send,
      tag: 'सामाजिक',
      pinColor: 'yellow' as const,
      tilt: 'md:-rotate-1',
      cardBg: 'bg-lavender-50 border-cobalt-500',
      iconBg: 'bg-cobalt-500 text-white',
      desc: 'Send warm wedding, birthday, and festival wishes on family WhatsApp groups.',
    },
    {
      title: 'Cafe & Airport Gate Directions',
      titleHindi: 'कैफे और एयरपोर्ट सहायता',
      slug: 'cafe-airport',
      icon: Coffee,
      tag: 'यात्रा और कैफे',
      pinColor: 'green' as const,
      tilt: 'md:rotate-1',
      cardBg: 'bg-tealbrand-50 border-tealbrand-600',
      iconBg: 'bg-tealbrand-500 text-white',
      desc: 'Order ginger tea with less sugar and ask for boarding gates at the airport.',
    },
    {
      title: 'Chatting with Grandchildren',
      titleHindi: 'बच्चों और नाती-पोतों से बात',
      slug: 'family-chat',
      icon: Users,
      tag: 'परिवार',
      pinColor: 'red' as const,
      tilt: 'md:-rotate-1',
      cardBg: 'bg-cream-50 border-chalkboard-700',
      iconBg: 'bg-chalkboard-800 text-sunshine-300',
      desc: 'Bond with English-speaking kids about school, homework, and bedtime stories.',
    },
  ];

  const scheduleSteps = [
    { time: 'STEP 1', label: 'Aarti Didi Welcome', hindi: 'दीदी का स्वागत', href: '#classroom-welcome', active: true },
    { time: 'STEP 2', label: 'Practise Speaking', hindi: 'आवाज़ से अभ्यास', href: '/voice', active: false },
    { time: 'STEP 3', label: 'Continue Learning', hindi: 'कक्षा & 22 नियम', href: '/classroom', active: false },
    { time: 'STEP 4', label: 'Everyday Scenarios', hindi: 'सब्जी मंडी & क्लिनिक', href: '/scenarios', active: false },
    { time: 'STEP 5', label: 'Progress Binder', hindi: 'प्रगति पुस्तिका', href: '/dashboard', active: false },
  ];

  const weekDots = [
    { day: 'M', filled: 4 },
    { day: 'T', filled: 3 },
    { day: 'W', filled: 3 },
    { day: 'T', filled: 4 },
    { day: 'F', filled: 5, today: true },
    { day: 'S', filled: streakCount >= 6 ? 3 : 1 },
    { day: 'S', filled: streakCount >= 7 ? 2 : 0 },
  ];

  return (
    <div className="space-y-12 py-2 max-w-6xl mx-auto">
      {/* ================================================================= */}
      {/* 1. ACTUAL CLASSROOM WELCOME + VOICE HERO SECTION                  */}
      {/* ================================================================= */}
      <section
        id="classroom-welcome"
        className={`rounded-[36px] border-[3px] overflow-hidden shadow-tactile-lg ${
          highContrast ? 'bg-slate-950 border-amber-400' : 'bg-cream-100 border-ink-900'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Classroom Planner Sidebar (Inspired by Screenshots 2 & 3) */}
          <aside
            className={`lg:col-span-4 p-5 sm:p-6 border-b-[3px] lg:border-b-0 lg:border-r-[3px] flex flex-col justify-between ${
              highContrast
                ? 'bg-slate-900 border-amber-400 text-white'
                : 'bg-notebook-paper border-ink-900 text-ink-900'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b-2 border-coral-300 pb-3">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-coral-600">
                    TODAY&apos;S CLASSROOM
                  </span>
                  <h2 className="text-2xl font-black tracking-tight">आज की कक्षा</h2>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-sunshine-400 border-2 border-ink-900 text-center shadow-sm">
                  <div className="text-base font-black leading-none">{streakCount}</div>
                  <div className="text-[9px] font-black uppercase">Day Streak</div>
                </div>
              </div>

              <div className="space-y-2">
                {scheduleSteps.map((step, idx) => (
                  <Link
                    key={idx}
                    href={step.href}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl border-2 transition-all ${
                      step.active
                        ? 'bg-sunshine-200 border-ink-900 shadow-sm'
                        : 'bg-white/80 border-ink-900/10 hover:bg-sunshine-100 hover:border-ink-900/30'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                          step.active ? 'bg-coral-500 text-white' : 'bg-cream-200 text-ink-900/70'
                        }`}
                      >
                        {step.time}
                      </span>
                      <div>
                        <div className="text-sm font-black leading-tight">{step.label}</div>
                        <div className="text-[11px] font-bold opacity-70">{step.hindi}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-60 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Continue Learning CTA right inside Classroom Planner */}
            <div className="pt-5 mt-5 border-t-2 border-ink-900/10 space-y-2.5">
              <Link
                href="/classroom"
                className="w-full py-3.5 px-5 rounded-full bg-sunshine-400 hover:bg-sunshine-300 text-ink-900 font-black text-base border-2 border-ink-900 shadow-tactile flex items-center justify-center gap-2 transition-all active:translate-y-0.5"
              >
                <BookOpen className="w-5 h-5" />
                <span>Continue Learning &bull; आगे सीखें</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2 text-center">
                <Link
                  href="/grammar"
                  className="py-2 px-3 rounded-xl bg-white border-2 border-ink-900/15 text-xs font-black hover:bg-lavender-100"
                >
                  📖 22 Golden Rules
                </Link>
                <Link
                  href="/learn"
                  className="py-2 px-3 rounded-xl bg-white border-2 border-ink-900/15 text-xs font-black hover:bg-blush-100"
                >
                  ✨ Idioms Hub
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Classroom Stage: Chalkboard + Aarti Didi Welcome + HERO VOICE CONSOLE */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            {/* Green Classroom Chalkboard */}
            <div
              className={`p-6 sm:p-8 flex-1 relative ${
                highContrast ? 'bg-slate-950 text-white' : 'bg-chalkboard-wall text-white'
              }`}
            >
              {/* Chalkboard Top Label & Board Writing */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-dashed border-white/25">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-sunshine-300 text-xs font-black tracking-wide">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AARTI DIDI&apos;S CLASSROOM &bull; आरती दीदी की कक्षा</span>
                </div>
                <div className="font-mono text-xs sm:text-sm text-sunshine-200 bg-black/25 px-3.5 py-1.5 rounded-xl border border-white/15">
                  Chalk Note: [Subject] + [Verb] + [Object] ✏️
                </div>
              </div>

              {/* Aarti Didi Welcome + Speech Bubble */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 flex flex-col items-center">
                  <AartiDidiAvatar
                    state={avatarState}
                    size="medium"
                    showSpeechBubble={false}
                  />
                </div>

                <div className="md:col-span-7 space-y-4">
                  {/* Classroom Speech Bubble (Inspired by Screenshot 3) */}
                  <div className="p-5 rounded-[24px] bg-cream-50 text-ink-900 border-[3px] border-ink-900 shadow-tactile relative">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sunshine-400 text-ink-900">
                        👩‍🏫 नमस्ते {userName} जी!
                      </span>
                      <div className="flex items-center gap-1.5">
                        <SpeechPlayer
                          text={heroHindiMsg}
                          label="हिंदी"
                          lang="hi-IN"
                          femaleVoice={true}
                          className="!py-1 !px-3 !text-xs !min-h-[36px] !bg-chalkboard-800"
                        />
                        <SpeechPlayer
                          text={heroEnglishMsg}
                          label="English"
                          lang="en-IN"
                          femaleVoice={true}
                          className="!py-1 !px-3 !text-xs !min-h-[36px] !bg-cobalt-500"
                        />
                      </div>
                    </div>

                    <p className="text-base sm:text-lg font-black leading-snug">
                      &ldquo;{heroHindiMsg}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm font-semibold opacity-70 italic mt-1">
                      {heroEnglishMsg}
                    </p>
                  </div>

                  {/* Chalkboard Quick Speak Prompts */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-sunshine-300 uppercase">Try saying:</span>
                    {[
                      'I am learning English today.',
                      'Bhaiya, how much for tomatoes?',
                    ].map((phrase, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleHeroVoice(phrase)}
                        className="!min-h-[36px] px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/25 transition-colors"
                      >
                        &ldquo;{phrase}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Wooden Chalk Ledge */}
            <ClassroomDeskBanner />

            {/* HERO VOICE DESK CONSOLE — Making Voice the Hero of the Product */}
            <div
              className={`p-5 sm:p-6 ${
                highContrast ? 'bg-slate-900 text-white' : 'bg-cream-50 text-ink-900'
              }`}
            >
              <div className="p-5 rounded-[26px] border-2 border-ink-900 bg-gradient-to-r from-coral-50 via-sunshine-50 to-tealbrand-50 shadow-tactile flex flex-col md:flex-row items-center justify-between gap-5">
                <div className="space-y-1.5 text-center md:text-left flex-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-500 text-white text-xs font-black">
                    <Mic className="w-3.5 h-3.5" />
                    <span>VOICE-FIRST STUDIO &bull; बोलकर सीखें</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black">
                    {isCheckingVoice
                      ? 'आरती दीदी सुन रही हैं...'
                      : 'माइक दबाएँ और अभी अंग्रेजी या हिंदी में बोलें!'}
                  </h3>
                  <p className="text-sm font-bold opacity-75">
                    Tap the big mic right here on your desk — no typing, no exam, instant warm guidance from Didi.
                  </p>

                  {voiceReply && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-white border-2 border-emerald-500 text-left space-y-1 animate-fadeIn">
                      <div className="text-xs font-black text-emerald-700">
                        ✅ आपने बोला: &ldquo;{voiceReply.spoken}&rdquo;
                      </div>
                      <div className="text-sm font-black text-ink-900">
                        Ideal English: &ldquo;{voiceReply.idealEnglish}&rdquo;
                      </div>
                      <div className="text-xs font-bold opacity-80">{voiceReply.adviceHindi}</div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center gap-2 shrink-0">
                  <WhatsAppVoiceButton
                    lang="en-IN"
                    size="large"
                    label="अभी बोलें (Tap & Speak)"
                    onSpeechRecognized={handleHeroVoice}
                  />
                  <Link
                    href="/voice"
                    className="text-xs font-black text-cobalt-600 hover:underline flex items-center gap-1"
                  >
                    <span>Open Full Voice Classroom</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. TODAY'S RECO (Pinned Sticky Note / Polaroid Card)              */}
      {/* ================================================================= */}
      <section className="relative">
        <div
          className={`relative p-6 sm:p-8 rounded-[32px] border-[3px] flex flex-col md:flex-row items-center justify-between gap-6 ${
            highContrast
              ? 'bg-slate-900 border-amber-400 text-white'
              : 'bg-sunshine-100 border-ink-900 text-ink-900 shadow-tactile-lg'
          }`}
        >
          {/* Masking Tape Corners & Red Pushpin (Screenshots 1 & 4) */}
          <MaskingTape className="absolute -top-3 left-10 -rotate-6 hidden sm:block" />
          <Pushpin color="red" className="absolute -top-3 right-10" />

          <div className="flex items-center gap-5">
            <div className="hidden sm:flex w-20 h-20 rounded-2xl bg-white border-2 border-ink-900 p-2 items-center justify-center shadow-sm -rotate-2 shrink-0">
              <StudyBuddyDoodle className="w-16 h-16" />
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral-500 text-white text-xs font-black">
                <span>📌 TODAY&apos;S RECO &bull; आज की सिफारिश</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">
                Build 3 Simple Sentences with &ldquo;is / am / are&rdquo;
              </h2>
              <p className="text-sm sm:text-base font-bold opacity-80 max-w-2xl">
                आरती दीदी की सलाह: आज केवल 5 मिनट में <strong>Subject + Verb + Object</strong> के 3 छोटे वाक्य बोलकर पक्के करें।
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <SpeechPlayer
              text="Today's recommendation: Let us practice building three simple English sentences using is, am, and are!"
              label="सुनें • Listen"
              lang="en-IN"
              className="!bg-white !text-ink-900 !border-ink-900 hover:!bg-cream-100"
            />
            <Link
              href="/classroom"
              className="px-7 py-4 rounded-full bg-ink-900 text-sunshine-300 hover:bg-cobalt-600 hover:text-white font-black text-base border-2 border-ink-900 shadow-tactile flex items-center gap-2 transition-all"
            >
              <span>Start Today&apos;s Reco</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. LEARNING PROGRESS (Open 3-Ring School Binder - Screenshots 4&5) */}
      {/* ================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-lavender-100 text-cobalt-700 border border-lavender-300">
              📓 Learning Progress &bull; मेरी प्रगति पुस्तिका
            </span>
            <h2 className="text-3xl font-black mt-1.5">Your Classroom Notebook</h2>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-full bg-cobalt-500 text-white font-black text-sm border-2 border-ink-900 shadow-tactile hover:bg-cobalt-600 flex items-center gap-1.5"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Open Full Progress Binder</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Open 2-Page Binder Container */}
        <div
          className={`rounded-[34px] border-[3px] p-4 sm:p-6 ${
            highContrast
              ? 'bg-slate-900 border-amber-400'
              : 'bg-cobalt-500 border-ink-900 shadow-tactile-lg'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 lg:gap-0 items-stretch">
            {/* Left Binder Page: Learner Polaroid & Pinned Stat Cards */}
            <div className="lg:col-span-5 bg-notebook-paper text-ink-900 rounded-[24px] border-2 border-ink-900 p-6 flex flex-col justify-between space-y-5 relative">
              <div className="flex items-start justify-between gap-4">
                <div className="relative bg-white p-3 rounded-xl border-2 border-ink-900 shadow-polaroid -rotate-2">
                  <MaskingTape className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4" />
                  <div className="w-20 h-20 rounded-lg bg-lavender-100 flex items-center justify-center text-3xl font-black text-cobalt-700">
                    {userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-center text-xs font-black mt-1.5 truncate max-w-[84px]">
                    {userName}
                  </div>
                </div>

                <div className="flex-1 space-y-2">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-sunshine-300 border border-ink-900 text-xs font-black">
                    LEVEL {level} LEARNER
                  </span>
                  <h3 className="text-xl font-black leading-tight">
                    आप बहुत अच्छा सीख रही हैं! 🌟
                  </h3>
                  <p className="text-xs font-bold opacity-70">
                    Keep speaking 15 mins daily with Aarti Didi.
                  </p>
                </div>
              </div>

              {/* 3 Taped Mini Stat Badges (Screenshot 4 bottom-left) */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-2xl bg-sunshine-100 border-2 border-ink-900 text-center">
                  <Flame className="w-5 h-5 text-coral-500 mx-auto mb-0.5 fill-current" />
                  <div className="text-lg font-black">{streakCount}d</div>
                  <div className="text-[10px] font-black uppercase opacity-70">Streak</div>
                </div>
                <div className="p-3 rounded-2xl bg-lavender-100 border-2 border-ink-900 text-center">
                  <Award className="w-5 h-5 text-cobalt-600 mx-auto mb-0.5" />
                  <div className="text-lg font-black">{totalPoints}</div>
                  <div className="text-[10px] font-black uppercase opacity-70">Points</div>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-100 border-2 border-ink-900 text-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 mx-auto mb-0.5" />
                  <div className="text-lg font-black">{todayMinutes}m</div>
                  <div className="text-[10px] font-black uppercase opacity-70">Today</div>
                </div>
              </div>
            </div>

            {/* Center Metal Binder Rings (Screenshots 4 & 5) */}
            <div className="lg:col-span-1 flex items-center justify-center">
              <BinderRings count={4} />
            </div>

            {/* Right Binder Page: Weekly Attendance Grid + Quick Links */}
            <div className="lg:col-span-5 bg-notebook-paper text-ink-900 rounded-[24px] border-2 border-ink-900 p-6 flex flex-col justify-between space-y-5 relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-cobalt-600" />
                  <h3 className="text-lg font-black">Weekly Classroom Attendance</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
                  On Track
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2 items-end py-2">
                {weekDots.map((d, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <div className="flex flex-col-reverse gap-1">
                      {[1, 2, 3, 4, 5].map((lv) => (
                        <div
                          key={lv}
                          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border ${
                            lv <= d.filled
                              ? d.today
                                ? 'bg-sunshine-400 border-ink-900'
                                : 'bg-cobalt-500 border-cobalt-600'
                              : 'bg-stripe-lavender border-lavender-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`text-xs font-black ${d.today ? 'text-coral-600' : 'opacity-65'}`}>
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2 border-t-2 border-ink-900/10">
                <Link
                  href="/dashboard"
                  className="py-2.5 px-3 rounded-full bg-ink-900 text-white font-black text-xs text-center hover:bg-cobalt-600 transition-colors"
                >
                  Full Progress →
                </Link>
                <Link
                  href="/vocabulary"
                  className="py-2.5 px-3 rounded-full bg-sunshine-300 text-ink-900 border-2 border-ink-900 font-black text-xs text-center hover:bg-sunshine-400 transition-colors"
                >
                  Word Notebook 📖
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. EVERYDAY CONVERSATION SCENARIOS (Corkboard + Pushpins - Img 1) */}
      {/* ================================================================= */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-coral-100 text-coral-600 border border-coral-300">
              Explore Everyday Scenarios &bull; रोज़मर्रा की बातचीत
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-1.5">
              Classroom Bulletin Corkboard
            </h2>
            <p className="text-base sm:text-lg opacity-75 font-semibold">
              पिन किए हुए किसी भी विषय को चुनें और अभी बोलकर अभ्यास शुरू करें:
            </p>
          </div>

          <Link
            href="/scenarios"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border-2 border-ink-900 font-black text-ink-900 hover:bg-sunshine-200 text-sm whitespace-nowrap shadow-tactile"
          >
            <span>Explore All Scenarios</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Framed Wooden Corkboard (Inspired by Screenshot 1) */}
        <div
          className={`p-5 sm:p-8 rounded-[34px] border-[8px] shadow-tactile-lg ${
            highContrast
              ? 'bg-slate-950 border-amber-400'
              : 'bg-corkboard border-wood-200 ring-4 ring-ink-900'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {scenarios.map((sc) => {
              const Icon = sc.icon;
              return (
                <Link
                  key={sc.slug}
                  href={`/scenarios/${sc.slug}`}
                  className={`relative p-5 pt-7 rounded-2xl border-[3px] flex flex-col justify-between transition-all duration-200 hover:rotate-0 hover:-translate-y-1.5 ${
                    sc.tilt
                  } ${
                    highContrast
                      ? 'bg-slate-900 border-white text-white'
                      : `${sc.cardBg} text-ink-900 shadow-polaroid`
                  }`}
                >
                  {/* Colored Pushpin at top center */}
                  <Pushpin color={sc.pinColor} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 border-ink-900 ${sc.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-black px-3 py-1 rounded-full bg-white border border-ink-900/20">
                        {sc.tag}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-black leading-snug">{sc.title}</h3>
                      <p className="text-sm font-extrabold text-chalkboard-800 mt-0.5">{sc.titleHindi}</p>
                    </div>

                    <p className="text-xs sm:text-sm opacity-80 font-semibold leading-relaxed">
                      {sc.desc}
                    </p>
                  </div>

                  <div className="pt-3 mt-4 border-t-2 border-ink-900/10 flex items-center justify-between font-black text-xs sm:text-sm">
                    <span className="flex items-center gap-1">
                      <Volume2 className="w-4 h-4 text-coral-600" />
                      <span>Start Speaking &bull; बोलें</span>
                    </span>
                    <span className="w-7 h-7 rounded-full bg-ink-900 text-sunshine-300 flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
