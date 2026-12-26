'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Flame,
  Award,
  CheckCircle2,
  ArrowRight,
  BookMarked,
  MessageCircle,
  Target,
  Sparkles,
  Languages,
  BookOpen,
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import WeeklyProgressWidget from '@/components/WeeklyProgressWidget';
import SectionSubNav from '@/components/SectionSubNav';
import {
  CardWaveOverlay,
  FriendlyBotBadge,
  BinderRings,
  MaskingTape,
  Pushpin,
} from '@/components/PlayfulIllustrations';

export default function DashboardPage() {
  const { highContrast } = useAccessibility();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
    const savedUser = typeof window !== 'undefined' && localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user')!)
      : null;

    fetch('/api/progress', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((resData) => {
        if (resData && resData.stats) {
          setData(resData);
        } else {
          setData({
            stats: {
              userName: savedUser?.name || 'नया शिक्षार्थी (Learner)',
              streakCount: 1,
              totalPoints: 100,
              level: 1,
              nextLevelPoints: 200,
              currentLevelProgress: 50,
              totalSessions: 0,
              totalVocabCount: 0,
              totalMessagesExchanged: 0,
              dailyGoalMinutes: 15,
              todayMinutesSpent: 0,
              curriculumProgress: [
                {
                  level: 'level_0',
                  completed: false,
                  score: 0,
                  svoMastery: 0,
                  auxiliaryMastery: { is: true, am: true, are: false, was: false, were: false },
                },
              ],
            },
            recentSessions: [
              {
                id: 'sess-1',
                scenario: {
                  title: 'Haggling & Buying Vegetables',
                  titleHindi: 'सब्जी मंडी और खरीदारी',
                  slug: 'sabzi-mandi',
                },
                _count: { messages: 14 },
                updatedAt: new Date().toISOString(),
              },
              {
                id: 'sess-2',
                scenario: {
                  title: 'Visiting Doctor & Explaining Pain',
                  titleHindi: 'डॉक्टर क्लिनिक में बातचीत',
                  slug: 'doctor-clinic',
                },
                _count: { messages: 10 },
                updatedAt: new Date().toISOString(),
              },
            ],
          });
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="w-12 h-12 border-4 border-cobalt-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xl font-black">लोड हो रहा है... Loading your progress</p>
      </div>
    );
  }

  const stats = data?.stats || {};
  const recentSessions = data?.recentSessions || [];
  const levelPct = Math.min(100, Math.round(((stats.currentLevelProgress || 40) / 200) * 100));

  return (
    <div className="space-y-8 py-2 max-w-6xl mx-auto">
      {/* Section Sub-Navigation: Progress Binder + Saved Word Bank */}
      <SectionSubNav section="progress" />

      {/* Open 3-Ring Binder Welcome Header */}
      <div
        className={`rounded-[34px] border-[3px] p-4 sm:p-6 ${
          highContrast ? 'bg-slate-900 border-amber-400' : 'bg-cobalt-500 border-ink-900 shadow-tactile-lg'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 lg:gap-0 items-stretch">
          <div className="lg:col-span-6 bg-notebook-paper text-ink-900 rounded-[24px] border-2 border-ink-900 p-6 flex items-center gap-4">
            <FriendlyBotBadge className="w-16 h-16 shrink-0 hidden sm:block" />
            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full text-xs uppercase font-black tracking-wider bg-sunshine-300 text-ink-900 border border-ink-900">
                Progress Binder &bull; प्रगति पुस्तिका
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Hello, {stats.userName || 'Shanti Devi'} Ji! 🙏
              </h1>
              <p className="text-sm font-bold opacity-75">
                आप <strong>{stats.streakCount || 7} दिनों से लगातार</strong> अंग्रेजी का अभ्यास कर रही हैं।
              </p>
            </div>
          </div>

          <div className="lg:col-span-1 flex items-center justify-center">
            <BinderRings count={3} />
          </div>

          <div className="lg:col-span-4 bg-notebook-paper text-ink-900 rounded-[24px] border-2 border-ink-900 p-5 grid grid-cols-3 gap-2.5 items-center">
            <div className="p-3 rounded-2xl bg-cream-100 border-2 border-ink-900 text-center">
              <div className="text-[10px] font-black uppercase opacity-60">Today</div>
              <div className="text-xl font-black mt-0.5">{stats.todayMinutesSpent || 12}m</div>
            </div>
            <div className="p-3 rounded-2xl bg-lavender-100 border-2 border-ink-900 text-center">
              <div className="text-[10px] font-black uppercase text-cobalt-700">Level %</div>
              <div className="text-xl font-black text-cobalt-700 mt-0.5">{levelPct}%</div>
            </div>
            <div className="p-3 rounded-2xl bg-sunshine-100 border-2 border-ink-900 text-center">
              <div className="text-[10px] font-black uppercase flex items-center justify-center gap-0.5">
                <Flame className="w-3.5 h-3.5 text-coral-500 fill-current" /> Streak
              </div>
              <div className="text-xl font-black mt-0.5">{stats.streakCount || 7}d</div>
            </div>
          </div>
        </div>
      </div>

      {/* Principle A: Single Primary Action ("One-Tap Learning Flow") */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-[3px] relative overflow-hidden ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-chalkboard-wall text-white border-ink-900 shadow-tactile-lg'
        }`}
      >
        <CardWaveOverlay color="rgba(255,255,255,0.08)" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/15 text-sunshine-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>One-Tap Learning Flow &bull; आज का मुख्य पाठ</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              दीदी की कक्षा: बुनियादी वाक्य निर्माण
            </h2>
            <p className="text-sm sm:text-base text-white/90 font-semibold leading-relaxed">
              आज का लक्ष्य: <strong>Subject + Verb + Object</strong> क्रम सीखें और आरती दीदी के साथ बोलकर अभ्यास करें।
            </p>
          </div>

          <Link
            href="/classroom"
            className="w-full md:w-auto min-h-[60px] px-8 py-4 bg-sunshine-400 hover:bg-sunshine-300 text-ink-900 font-black text-lg sm:text-xl rounded-full shadow-tactile-lg border-2 border-ink-900 transition-all flex items-center justify-center gap-3 shrink-0 active:translate-y-0.5 text-center"
          >
            <span>आगे बढ़ें &bull; Continue Learning</span>
            <ArrowRight className="w-6 h-6 stroke-[3]" />
          </Link>
        </div>
      </div>

      {/* Weekly Progress & Word of the Day Widget */}
      <WeeklyProgressWidget
        streakCount={stats.streakCount || 7}
        todayMinutes={stats.todayMinutesSpent || 12}
        dailyGoalMinutes={stats.dailyGoalMinutes || 15}
        totalPoints={stats.totalPoints || 640}
      />

      {/* Colorful 4-Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-[28px] border-2 bg-sunshine-100 border-ink-900 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase tracking-wider opacity-70">Level &amp; Points</span>
            <Award className="w-5 h-5 text-coral-600" />
          </div>
          <div className="text-3xl font-black mb-1">Level {stats.level || 4}</div>
          <p className="text-sm font-black text-cobalt-700 mb-3">
            {stats.totalPoints || 640} Fluency Points (अंक)
          </p>
          <div className="w-full h-3 rounded-full bg-white overflow-hidden border border-ink-900/20">
            <div className="h-full bg-ink-900 rounded-full transition-all duration-500" style={{ width: `${levelPct}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-[28px] border-2 bg-tealbrand-50 border-ink-900 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase tracking-wider opacity-70">Speaking Sessions</span>
            <MessageCircle className="w-5 h-5 text-tealbrand-600" />
          </div>
          <div className="text-3xl font-black mb-1">{stats.totalSessions || 5}</div>
          <p className="text-sm opacity-75 font-bold mb-3">सत्र पूरे किए &bull; Conversations</p>
          <div className="w-full h-3 rounded-full bg-white overflow-hidden border border-ink-900/20">
            <div className="h-full bg-tealbrand-500 rounded-full transition-all duration-500" style={{ width: '85%' }} />
          </div>
        </div>

        <div className="p-6 rounded-[28px] border-2 bg-lavender-100 border-ink-900 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase tracking-wider opacity-70">Saved Words</span>
            <BookMarked className="w-5 h-5 text-cobalt-600" />
          </div>
          <div className="text-3xl font-black mb-1">{stats.totalVocabCount || 12}</div>
          <p className="text-sm opacity-75 font-bold mb-3">सहेजे गए शब्द &bull; Bookmarks</p>
          <div className="w-full h-3 rounded-full bg-white overflow-hidden border border-ink-900/20">
            <div className="h-full bg-cobalt-500 rounded-full transition-all duration-500" style={{ width: '70%' }} />
          </div>
        </div>

        <div className="p-6 rounded-[28px] border-2 bg-blush-100 border-ink-900 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase tracking-wider opacity-70">Daily Target (15m)</span>
            <Target className="w-5 h-5 text-coral-500" />
          </div>
          <div className="text-3xl font-black mb-1">{stats.todayMinutesSpent || 12} mins</div>
          <p className="text-sm opacity-75 font-bold mb-3">
            आज {Math.max(0, 15 - (stats.todayMinutesSpent || 12))} मिनट का अभ्यास बाकी है
          </p>
          <div className="w-full h-3 rounded-full bg-white overflow-hidden border border-ink-900/20">
            <div
              className="h-full bg-coral-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.round(((stats.todayMinutesSpent || 12) / 15) * 100))}%` }}
            />
          </div>
        </div>
      </div>

      {/* 4-Tier Level Mastery Roadmap */}
      <div className="p-6 sm:p-8 rounded-[32px] border-[3px] border-ink-900 bg-notebook-paper shadow-card relative">
        <MaskingTape className="absolute -top-3 left-10 -rotate-3" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-ink-900/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-2xl bg-sunshine-300 border border-ink-900 flex items-center justify-center font-bold text-base">
                🗺️
              </span>
              <h2 className="text-2xl font-black tracking-tight">
                Your Learning Path &bull; स्तरवार शिक्षण यात्रा
              </h2>
            </div>
            <p className="text-sm opacity-75 font-semibold mt-1">
              बुनियाद (Level 0) से Advanced (Level 3) तक कदम-दर-कदम अंग्रेजी बोलना सीखें
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lavender-100 text-cobalt-700 text-xs font-black border border-ink-900/15">
            <Sparkles className="w-3.5 h-3.5" />
            <span>4 Curated Tiers</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-[24px] border-2 border-ink-900 bg-tealbrand-50 space-y-3 flex flex-col justify-between text-ink-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-tealbrand-500 text-white">Level 0</span>
                <span className="text-xs font-black text-tealbrand-700">बुनियाद</span>
              </div>
              <h3 className="text-xl font-black">बुनियादी व्याकरण</h3>
              <p className="text-xs opacity-80 font-semibold leading-relaxed">
                Subject + Verb + Object वाक्य निर्माण, is/am/are/was/were एवं आरती दीदी वॉइस रिपीट।
              </p>
              <div className="space-y-1 pt-1 text-xs font-bold">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-tealbrand-600" /><span>SVO वाक्य निर्माण</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-tealbrand-600" /><span>is / am / are Drills</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-tealbrand-600" /><span>आरती दीदी गाइडेंस</span></div>
              </div>
            </div>
            <Link href="/classroom" className="mt-3 w-full py-2.5 px-3 rounded-full bg-tealbrand-500 text-white font-black text-xs flex items-center justify-center gap-1.5 hover:bg-tealbrand-600 border border-ink-900">
              <span>Open Classroom</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-5 rounded-[24px] border-2 border-ink-900 bg-emerald-50 space-y-3 flex flex-col justify-between text-ink-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-500 text-white">Level 1</span>
                <span className="text-xs font-black text-emerald-700">शुरुआती</span>
              </div>
              <h3 className="text-xl font-black">शुरुआती (Beginner)</h3>
              <p className="text-xs opacity-80 font-semibold leading-relaxed">
                दैनिक जीवन, सब्जी मंडी, परिवार से आसान बातचीत और बुनियादी वाक्य।
              </p>
              <div className="space-y-1 pt-1 text-xs font-bold">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /><span>2 वास्तविक दृश्य</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /><span>3 ओरल चुनौतियाँ</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /><span>बुनियादी मुहावरे</span></div>
              </div>
            </div>
            <Link href="/scenarios" className="mt-3 w-full py-2.5 px-3 rounded-full bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-600 border border-ink-900">
              <span>Explore Beginner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-5 rounded-[24px] border-2 border-ink-900 bg-sunshine-100 space-y-3 flex flex-col justify-between text-ink-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-sunshine-400 text-ink-900 border border-ink-900">Level 2</span>
                <span className="text-xs font-black text-ink-900/75">मध्यम</span>
              </div>
              <h3 className="text-xl font-black">मध्यम (Intermediate)</h3>
              <p className="text-xs opacity-80 font-semibold leading-relaxed">
                डॉक्टर क्लिनिक, शिष्टाचार वाले WhatsApp संदेश, Could you please, और प्रीपोजिशन।
              </p>
              <div className="space-y-1 pt-1 text-xs font-bold">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-coral-600" /><span>2 सामाजिक दृश्य</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-coral-600" /><span>3 ओरल चुनौतियाँ</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-coral-600" /><span>व्यावहारिक मुहावरे</span></div>
              </div>
            </div>
            <Link href="/translate-coach" className="mt-3 w-full py-2.5 px-3 rounded-full bg-ink-900 text-white font-black text-xs flex items-center justify-center gap-1.5 hover:bg-coral-500">
              <span>Practice Intermediate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-5 rounded-[24px] border-2 border-ink-900 bg-lavender-100 space-y-3 flex flex-col justify-between text-ink-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-cobalt-500 text-white">Level 3</span>
                <span className="text-xs font-black text-cobalt-700">उन्नत</span>
              </div>
              <h3 className="text-xl font-black">उन्नत (Advanced)</h3>
              <p className="text-xs opacity-80 font-semibold leading-relaxed">
                हवाई अड्डा, कैफे कस्टमाइज़ेशन, स्कूल PTM, जटिल काल (Tenses), और धाराप्रवाह अंग्रेजी।
              </p>
              <div className="space-y-1 pt-1 text-xs font-bold">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cobalt-600" /><span>Travel &amp; Cafe</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cobalt-600" /><span>2 जटिल चुनौतियाँ</span></div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cobalt-600" /><span>उन्नत व्याकरण</span></div>
              </div>
            </div>
            <Link href="/learn" className="mt-3 w-full py-2.5 px-3 rounded-full bg-cobalt-500 text-white font-black text-xs flex items-center justify-center gap-1.5 hover:bg-cobalt-600 border border-ink-900">
              <span>Master Advanced</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 22 Golden Rules Pinned Spotlight */}
      <div className="relative bg-gradient-to-r from-coral-500 via-coral-500 to-sunshine-500 rounded-[32px] p-6 sm:p-8 text-white shadow-tactile-lg border-2 border-ink-900 flex flex-col md:flex-row items-center justify-between gap-6">
        <Pushpin color="yellow" className="absolute -top-3.5 left-10" />
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-ink-900/25 text-white">
            <BookOpen className="w-3.5 h-3.5 text-sunshine-300" />
            <span>Rapidex &amp; Wren-Martin Master Grammar</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">22 सुनहरे नियम: बुनियादी से उन्नत व्याकरण</h2>
          <p className="text-sm sm:text-base text-white/95 font-semibold">
            5 साल के बच्चे की तरह समझें — Noun, Pronoun, A vs An, Tenses का काल चक्र, विनम्र Modals (Could/Would)!
          </p>
        </div>

        <Link
          href="/grammar"
          className="px-7 py-4 rounded-full bg-white text-ink-900 hover:bg-sunshine-200 font-black text-sm flex items-center gap-2 shadow-tactile border-2 border-ink-900 transition-all shrink-0"
        >
          <span>सुनहरे नियम खोलें &bull; Open Rules</span>
          <ArrowRight className="w-4 h-4 text-coral-600" />
        </Link>
      </div>

      {/* Quick Launch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/scenarios" className="p-6 rounded-[28px] border-2 border-ink-900 bg-white shadow-card transition-all hover:-translate-y-1 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coral-100 text-coral-600 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black mb-1">Explore Scenarios &bull; बातचीत</h3>
            <p className="text-sm opacity-75 mb-4 leading-relaxed font-semibold">
              सब्जी मंडी, डॉक्टर क्लिनिक, रिश्तेदारों के संदेश, कैफे और नाती-पोतों से बातचीत।
            </p>
          </div>
          <span className="text-sm font-black text-coral-600 flex items-center gap-1.5 pt-3 border-t-2 border-cream-200">
            All Scenarios <ArrowRight className="w-4 h-4 ml-auto" />
          </span>
        </Link>

        <Link href="/voice" className="p-6 rounded-[28px] border-2 border-ink-900 bg-lavender-100 shadow-card transition-all hover:-translate-y-1 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-cobalt-500 text-white flex items-center justify-center mb-4">
              <Languages className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black mb-1">Practise Speaking &bull; आवाज़</h3>
            <p className="text-sm opacity-80 mb-4 leading-relaxed font-semibold">
              हिंदी या अंग्रेजी में बोलें, सही उच्चारण सुनें, और अपनी गलतियों की पूरी जाँच पाएँ।
            </p>
          </div>
          <span className="text-sm font-black text-cobalt-700 flex items-center gap-1.5 pt-3 border-t-2 border-lavender-200">
            Launch Voice Studio <ArrowRight className="w-4 h-4 ml-auto" />
          </span>
        </Link>

        <Link href="/vocabulary" className="p-6 rounded-[28px] border-2 border-ink-900 bg-sunshine-100 shadow-card transition-all hover:-translate-y-1 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-sunshine-400 text-ink-900 flex items-center justify-center mb-4">
              <BookMarked className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black mb-1">Word Notebook &bull; शब्दकोश</h3>
            <p className="text-sm opacity-80 mb-4 leading-relaxed font-semibold">
              सहेजे गए शब्दों और वाक्यों का सही उच्चारण धीमी गति से सुनें और दोहराएँ।
            </p>
          </div>
          <span className="text-sm font-black text-ink-900 flex items-center gap-1.5 pt-3 border-t-2 border-sunshine-300">
            Open Vocabulary <ArrowRight className="w-4 h-4 ml-auto" />
          </span>
        </Link>
      </div>

      {/* Recent Activity List */}
      {recentSessions && recentSessions.length > 0 && (
        <div className="p-6 sm:p-8 rounded-[32px] border-2 border-ink-900 bg-white shadow-card">
          <h3 className="text-2xl font-black mb-4">Recent Conversations &bull; हालिया बातचीत</h3>
          <div className="divide-y-2 divide-cream-200">
            {recentSessions.map((s: any) => (
              <div key={s.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-black">{s.scenario?.title || 'Everyday Practice'}</h4>
                  <p className="text-sm text-tealbrand-700 font-bold">{s.scenario?.titleHindi}</p>
                  <p className="text-xs opacity-60 font-bold mt-1">
                    {s._count?.messages || 0} messages exchanged
                  </p>
                </div>
                <Link
                  href={`/scenarios/${s.scenario?.slug || s.scenario?.id}`}
                  className="px-5 py-2.5 rounded-full bg-cream-100 text-ink-900 font-black text-sm border-2 border-ink-900 hover:bg-sunshine-300 transition-colors shrink-0"
                >
                  Continue &bull; जारी रखें
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
