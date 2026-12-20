'use client';

import React from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  Mic,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BookMarked,
  HeartPulse,
  ShoppingBasket,
  Coffee,
  Users,
  Send,
  ShieldCheck,
  Languages,
} from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import AartiDidiAvatar from '@/components/AartiDidiAvatar';
import { CardWaveOverlay, StudyBuddyDoodle, CelebrationCrownBadge } from '@/components/PlayfulIllustrations';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export default function HomePage() {
  const { highContrast } = useAccessibility();

  const scenarios = [
    {
      title: 'Buying Vegetables & Groceries',
      titleHindi: 'सब्जी मंडी और खरीदारी',
      slug: 'sabzi-mandi',
      icon: ShoppingBasket,
      tag: 'दैनिक जीवन',
      desc: 'Ask for fresh tomatoes, check prices per kilo, and get extra coriander without hesitation.',
      cardBg: 'bg-sunshine-100 border-sunshine-400',
      iconBg: 'bg-sunshine-400 text-ink-900',
      tagBg: 'bg-white text-ink-900',
      waveColor: 'rgba(247, 183, 51, 0.25)',
    },
    {
      title: 'Visiting the Doctor at Clinic',
      titleHindi: 'डॉक्टर क्लिनिक में बातचीत',
      slug: 'clinic-visit',
      icon: HeartPulse,
      tag: 'स्वास्थ्य',
      desc: 'Explain headache, fever, blood pressure, and dosage instructions in clear simple English.',
      cardBg: 'bg-blush-100 border-coral-300',
      iconBg: 'bg-coral-500 text-white',
      tagBg: 'bg-white text-coral-600',
      waveColor: 'rgba(255, 107, 87, 0.16)',
    },
    {
      title: 'Polite WhatsApp to Relatives',
      titleHindi: 'रिश्तेदारों को व्हाट्सएप संदेश',
      slug: 'whatsapp-relatives',
      icon: Send,
      tag: 'सामाजिक',
      desc: 'Send warm wedding, birthday, and festival wishes on family WhatsApp groups confidently.',
      cardBg: 'bg-lavender-100 border-lavender-300',
      iconBg: 'bg-cobalt-500 text-white',
      tagBg: 'bg-white text-cobalt-700',
      waveColor: 'rgba(67, 97, 238, 0.14)',
    },
    {
      title: 'Cafe & Airport Gate Directions',
      titleHindi: 'कैफे और एयरपोर्ट सहायता',
      slug: 'cafe-airport',
      icon: Coffee,
      tag: 'यात्रा और कैफे',
      desc: 'Order ginger tea or coffee with less sugar, and ask for boarding gates at the airport.',
      cardBg: 'bg-tealbrand-50 border-tealbrand-200',
      iconBg: 'bg-tealbrand-500 text-white',
      tagBg: 'bg-white text-tealbrand-700',
      waveColor: 'rgba(0, 168, 181, 0.16)',
    },
    {
      title: 'Chatting with Grandchildren',
      titleHindi: 'बच्चों और नाती-पोतों से बात',
      slug: 'family-chat',
      icon: Users,
      tag: 'परिवार',
      desc: 'Bond with English-speaking kids about school, homework, drawing, and bedtime stories.',
      cardBg: 'bg-emerald-50 border-emerald-300',
      iconBg: 'bg-emerald-500 text-white',
      tagBg: 'bg-white text-emerald-800',
      waveColor: 'rgba(16, 185, 129, 0.16)',
    },
  ];

  return (
    <div className="space-y-14 py-2 max-w-6xl mx-auto">
      {/* Vibrant Color-Blocked Hero Section (Templates 3 & 4) */}
      <section
        className={`relative overflow-hidden rounded-[36px] border-2 p-6 sm:p-10 lg:p-12 ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-tealbrand-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        {/* Decorative floating stars & corner sun (Template 4) */}
        {!highContrast && (
          <>
            <div className="absolute -top-14 -right-14 w-48 h-48 rounded-full bg-sunshine-400/90 pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-cobalt-500/35 pointer-events-none" />
            <span className="absolute top-8 right-44 text-white/80 text-3xl select-none pointer-events-none hidden md:block">★</span>
            <span className="absolute bottom-10 right-16 text-sunshine-300 text-2xl select-none pointer-events-none hidden md:block">✦</span>
          </>
        )}

        <div className="relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-black bg-sunshine-400 text-ink-900 border-2 border-ink-900/15 shadow-tactile">
            <Sparkles className="w-4 h-4 text-coral-600" />
            <span>भारतीय परिवारों और माताओं के लिए • Indian Family English Studio</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Speak English Without Fear. <br />
            <span className={highContrast ? 'text-amber-400' : 'text-sunshine-300'}>
              बिना किसी झिझक के अंग्रेजी बोलिए।
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-white/95 max-w-3xl mx-auto leading-relaxed font-semibold">
            सब्जी मंडी, डॉक्टर क्लिनिक, रिश्तेदारों के व्हाट्सएप ग्रुप और बच्चों से अंग्रेजी में खुलकर बात करें।
            आरती दीदी हर वाक्य को प्यार से सुधारेंगी — कोई परीक्षा नहीं, कोई तनाव नहीं।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <Link
              href="/classroom"
              className={`px-7 py-4 rounded-full font-black text-lg sm:text-xl min-h-[58px] flex items-center gap-3 transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
                highContrast
                  ? 'bg-amber-400 text-black border-2 border-white'
                  : 'bg-sunshine-400 text-ink-900 hover:bg-sunshine-300 border-2 border-ink-900 shadow-tactile-lg'
              }`}
            >
              <Sparkles className="w-6 h-6 text-coral-600" />
              <span>दीदी की कक्षा • Classroom (Level 0)</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/scenarios"
              className={`px-7 py-4 rounded-full font-black text-lg sm:text-xl min-h-[58px] flex items-center gap-3 transition-all hover:-translate-y-0.5 ${
                highContrast
                  ? 'bg-emerald-400 text-black border-2 border-white'
                  : 'bg-ink-900 text-white hover:bg-cobalt-600 shadow-tactile-lg border-2 border-ink-900'
              }`}
            >
              <MessageCircle className="w-6 h-6 text-sunshine-400" />
              <span>बातचीत शुरू करें • Start Speaking</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/translate-coach"
              className="px-6 py-4 rounded-full font-black text-lg min-h-[58px] flex items-center gap-2 transition-all bg-white text-ink-900 hover:bg-cream-100 border-2 border-ink-900/15 shadow-tactile"
            >
              <Languages className="w-5 h-5 text-cobalt-500" />
              <span>अनुवाद &amp; गलतियाँ</span>
            </Link>

            <Link
              href="/learn"
              className="px-6 py-4 rounded-full font-black text-lg min-h-[58px] flex items-center gap-2 transition-all bg-lavender-100 text-cobalt-700 hover:bg-lavender-200 border-2 border-lavender-300 shadow-tactile"
            >
              <Sparkles className="w-5 h-5 text-cobalt-500" />
              <span>मुहावरे &amp; व्याकरण</span>
            </Link>

            <Link
              href="/vocabulary"
              className="px-6 py-4 rounded-full font-black text-lg min-h-[58px] flex items-center gap-2 transition-all bg-blush-100 text-ink-900 hover:bg-blush-200 border-2 border-coral-300 shadow-tactile"
            >
              <BookMarked className="w-5 h-5 text-coral-500" />
              <span>शब्दकोश</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Aarti Didi Welcome Studio Card */}
      <section
        className={`p-6 sm:p-9 rounded-[32px] border-2 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden ${
          highContrast
            ? 'bg-slate-950 border-emerald-400 text-white'
            : 'bg-white border-ink-900/15 text-ink-900 shadow-card'
        }`}
      >
        <CardWaveOverlay color="rgba(234, 230, 255, 0.55)" />
        <div className="shrink-0 flex flex-col items-center relative z-10">
          <AartiDidiAvatar state="speaking" size="medium" />
        </div>

        <div className="space-y-4 flex-1 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-black text-xl sm:text-2xl text-cobalt-700">
              Aarti Didi &bull; आरती दीदी (AI Mentor)
            </span>
            <div className="flex items-center gap-2">
              <SpeechPlayer
                text="नमस्ते जी! गलती करने से बिल्कुल मत डरिए। हम साथ मिलकर बहुत सरल अंग्रेजी सीखेंगे।"
                label="दीदी से सुनें (Hindi)"
                lang="hi-IN"
                femaleVoice={true}
                className="!py-1.5 !px-3.5 !text-xs !min-h-[42px]"
              />
              <SpeechPlayer
                text="Namaste ji! Arrey, do not worry about making mistakes at all. We will learn simple, everyday Indian English together, step by step, na?"
                label="English Voice"
                lang="en-IN"
                femaleVoice={true}
                className="!py-1.5 !px-3.5 !text-xs !min-h-[42px] !bg-cobalt-500 hover:!bg-cobalt-600"
              />
            </div>
          </div>
          <p className="text-base sm:text-lg font-bold opacity-85 leading-relaxed">
            &ldquo;नमस्ते जी! अगर आपको बिल्कुल शुरुआत (Level 0) से सीखना है — जैसे <em>I am, She is, They are</em> या वाक्य कैसे बनाते हैं — तो सीधे मेरी कक्षा में आएं। कोई परीक्षा नहीं, कोई तनाव नहीं!&rdquo;
          </p>
          <div className="pt-1">
            <Link
              href="/classroom"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink-900 text-white hover:bg-cobalt-600 font-black text-sm shadow-tactile transition-all"
            >
              <span>कक्षा में प्रवेश करें (Enter Classroom)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Real-Life Scenarios Section (Color-blocked Template 2 & 4 Cards) */}
      <section className="space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-coral-100 text-coral-600 border border-coral-300">
              5 Practical Situations &bull; 5 व्यावहारिक परिस्थितियाँ
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">Daily Life Speaking Practice</h2>
            <p className="text-lg opacity-75 font-semibold">
              अपनी पसंद का कोई भी विषय चुनें और सीधे आवाज से बात करना शुरू करें:
            </p>
          </div>

          <Link
            href="/scenarios"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border-2 border-ink-900/15 font-black text-cobalt-600 hover:bg-lavender-100 text-base whitespace-nowrap shadow-sm"
          >
            <span>View All 5 Scenarios</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scenarios.map((sc) => {
            const Icon = sc.icon;
            return (
              <Link
                key={sc.slug}
                href={`/scenarios/${sc.slug}`}
                className={`relative overflow-hidden p-6 rounded-[28px] border-2 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-tactile-lg ${
                  highContrast
                    ? 'bg-black border-slate-700 text-white hover:border-emerald-400'
                    : `${sc.cardBg} text-ink-900 shadow-card`
                }`}
              >
                {!highContrast && <CardWaveOverlay color={sc.waveColor} />}
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-13 h-13 p-3 rounded-2xl flex items-center justify-center shadow-sm ${
                        highContrast ? 'bg-amber-400 text-black' : sc.iconBg
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-black px-3.5 py-1 rounded-full border border-ink-900/10 ${highContrast ? 'bg-slate-800 text-white' : sc.tagBg}`}>
                      {sc.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black leading-snug">{sc.title}</h3>
                    <p className="text-base font-extrabold opacity-80 mt-0.5">
                      {sc.titleHindi}
                    </p>
                  </div>

                  <p className="text-sm opacity-80 font-semibold leading-relaxed">
                    {sc.desc}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t-2 border-ink-900/10 flex items-center justify-between font-black text-sm relative z-10">
                  <span>Start Practice &bull; बोलें</span>
                  <span className="w-8 h-8 rounded-full bg-white text-ink-900 flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4-Tier Curated Learning Path (Template 2 Dark & Pastel Course Cards) */}
      <section className="space-y-7">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-black uppercase tracking-wider px-4 py-1.5 rounded-full bg-sunshine-300 text-ink-900 border border-ink-900/15">
            Curated Progression &bull; स्तरवार शिक्षण
          </span>
          <h2 className="text-3xl sm:text-4xl font-black">
            Organized from Absolute Scratch to Advanced
          </h2>
          <p className="text-base sm:text-lg opacity-75 font-semibold">
            बुनियादी व्याकरण (Level 0) से लेकर रोजमर्रा की बातचीत, ओरल टेस्ट और धाराप्रवाह अंग्रेजी तक
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Tier 0 - Dark Ink Card (Template 2 dark course card) */}
          <div
            className={`relative overflow-hidden p-6 rounded-[28px] border-2 flex flex-col justify-between transition-all hover:-translate-y-1 ${
              highContrast
                ? 'bg-slate-900 border-cyan-400 text-white'
                : 'bg-ink-900 text-white border-ink-900 shadow-tactile-lg'
            }`}
          >
            <CardWaveOverlay color="rgba(255,255,255,0.07)" />
            <div className="space-y-3 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-tealbrand-500 text-white">
                🌱 Level 0 &bull; बुनियाद
              </div>
              <h3 className="text-2xl font-black">Sentence Building</h3>
              <p className="text-sm text-white/80 font-medium">
                आरती दीदी के साथ शुरू करें: <em>Subject + Verb + Object</em> जोड़ना, सहायक क्रियाएं <em>is/am/are/was/were</em>।
              </p>
              <ul className="space-y-1.5 text-xs text-white/90 font-bold pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sunshine-400" />
                  <span>Interactive SVO Sentence Builder</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sunshine-400" />
                  <span>is / am / are &amp; was / were Drills</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sunshine-400" />
                  <span>Aarti Didi Voice Repeat</span>
                </li>
              </ul>
            </div>
            <Link
              href="/classroom"
              className="mt-6 py-3 px-4 rounded-full bg-sunshine-400 text-ink-900 font-black text-sm flex items-center justify-center gap-2 hover:bg-sunshine-300 transition-colors relative z-10"
            >
              <span>दीदी की कक्षा • Level 0</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Tier 1 - Lavender Card (Template 2 periwinkle card) */}
          <div
            className={`relative overflow-hidden p-6 rounded-[28px] border-2 flex flex-col justify-between transition-all hover:-translate-y-1 ${
              highContrast
                ? 'bg-slate-900 border-emerald-400 text-white'
                : 'bg-lavender-100 text-ink-900 border-lavender-300 shadow-card'
            }`}
          >
            <CardWaveOverlay color="rgba(67, 97, 238, 0.1)" />
            <div className="space-y-3 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-cobalt-500 text-white">
                🟢 Level 1 &bull; शुरुआती
              </div>
              <h3 className="text-2xl font-black">Daily Essentials</h3>
              <p className="text-sm opacity-80 font-semibold">
                सब्जी मंडी, परिवार से आसान बातचीत, is/am/are और बुनियादी वाक्य बोलने का विश्वास।
              </p>
              <ul className="space-y-1.5 text-xs font-bold pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cobalt-600" />
                  <span>Sabzi Mandi &amp; Family Chat</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cobalt-600" />
                  <span>Basic Repeat &amp; Oral Drills</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cobalt-600" />
                  <span>Foundational Idioms &amp; Vocab</span>
                </li>
              </ul>
            </div>
            <Link
              href="/scenarios"
              className="mt-6 py-3 px-4 rounded-full bg-cobalt-500 text-white font-black text-sm flex items-center justify-center gap-2 hover:bg-cobalt-600 transition-colors relative z-10"
            >
              <span>Explore Beginner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Tier 2 - Sunshine Card */}
          <div
            className={`relative overflow-hidden p-6 rounded-[28px] border-2 flex flex-col justify-between transition-all hover:-translate-y-1 ${
              highContrast
                ? 'bg-slate-900 border-amber-400 text-white'
                : 'bg-sunshine-100 text-ink-900 border-sunshine-400 shadow-card'
            }`}
          >
            <CardWaveOverlay color="rgba(247, 183, 51, 0.22)" />
            <div className="space-y-3 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-sunshine-400 text-ink-900">
                🟡 Level 2 &bull; मध्यम
              </div>
              <h3 className="text-2xl font-black">Social &amp; Clinic</h3>
              <p className="text-sm opacity-80 font-semibold">
                डॉक्टर क्लिनिक, शिष्टाचार संदेश, Could you please, और प्रीपोजिशन (in/on/at)।
              </p>
              <ul className="space-y-1.5 text-xs font-bold pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-coral-600" />
                  <span>Doctor Visit &amp; WhatsApp Chat</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-coral-600" />
                  <span>Polite Requests &amp; Prepositions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-coral-600" />
                  <span>Everyday Situational Phrases</span>
                </li>
              </ul>
            </div>
            <Link
              href="/translate-coach"
              className="mt-6 py-3 px-4 rounded-full bg-ink-900 text-white font-black text-sm flex items-center justify-center gap-2 hover:bg-coral-500 transition-colors relative z-10"
            >
              <span>Practice Intermediate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Tier 3 - Blush/Coral Card */}
          <div
            className={`relative overflow-hidden p-6 rounded-[28px] border-2 flex flex-col justify-between transition-all hover:-translate-y-1 ${
              highContrast
                ? 'bg-slate-900 border-rose-400 text-white'
                : 'bg-blush-100 text-ink-900 border-coral-300 shadow-card'
            }`}
          >
            <CardWaveOverlay color="rgba(255, 107, 87, 0.14)" />
            <div className="space-y-3 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-coral-500 text-white">
                🔴 Level 3 &bull; उन्नत
              </div>
              <h3 className="text-2xl font-black">Real Confidence</h3>
              <p className="text-sm opacity-80 font-semibold">
                हवाई अड्डा, कैफे कस्टमाइज़ेशन, स्कूल PTM, जटिल काल (Tenses), और धाराप्रवाह बातचीत।
              </p>
              <ul className="space-y-1.5 text-xs font-bold pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-coral-600" />
                  <span>Airport &amp; Cafe Customization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-coral-600" />
                  <span>Nuanced Idioms &amp; Fluency</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-coral-600" />
                  <span>Tense Mastery (do/does/did)</span>
                </li>
              </ul>
            </div>
            <Link
              href="/learn"
              className="mt-6 py-3 px-4 rounded-full bg-coral-500 text-white font-black text-sm flex items-center justify-center gap-2 hover:bg-coral-600 transition-colors relative z-10"
            >
              <span>Master Advanced</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid with Playful Illustration Badges */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          className={`p-6 rounded-[28px] border-2 ${
            highContrast ? 'bg-slate-900 border-white text-white' : 'bg-white border-ink-900/10 shadow-card'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-tealbrand-100 text-tealbrand-700 flex items-center justify-center mb-4">
            <Mic className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black mb-2">WhatsApp Voice Note Interface</h3>
          <p className="text-base opacity-75 font-semibold">
            बड़ा माइक बटन दबाकर बोलें। रियल-टाइम ऑडियो वेवफ़ॉर्म से अपनी आवाज देखें।
          </p>
        </div>

        <div
          className={`p-6 rounded-[28px] border-2 ${
            highContrast ? 'bg-slate-900 border-white text-white' : 'bg-white border-ink-900/10 shadow-card'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-lavender-100 text-cobalt-600 flex items-center justify-center mb-4">
            <Languages className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black mb-2">Hinglish Code-Switching</h3>
          <p className="text-base opacity-75 font-semibold">
            &ldquo;Bhaiya tamatar fresh hai?&rdquo; जैसे वाक्य भी समझता है और अंग्रेजी में बोलना सिखाता है।
          </p>
        </div>

        <div
          className={`p-6 rounded-[28px] border-2 ${
            highContrast ? 'bg-slate-900 border-white text-white' : 'bg-white border-ink-900/10 shadow-card'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-sunshine-200 text-ink-900 flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black mb-2">Senior &amp; Adult Friendly</h3>
          <p className="text-base opacity-75 font-semibold">
            18px+ बड़े अक्षर, हाई-कंट्रास्ट मोड, 0.75x धीमी गति का ऑडियो और सहज टच बटन।
          </p>
        </div>
      </section>

      {/* Demo Credentials Section (Template 3 Celebration Blush + Sunshine Style) */}
      <section
        className={`border-2 rounded-[32px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 ${
          highContrast
            ? 'bg-slate-900 border-amber-400 text-white'
            : 'bg-blush-100 border-coral-300 shadow-card'
        }`}
      >
        <div className="flex items-center gap-4">
          <CelebrationCrownBadge className="w-16 h-16 shrink-0 hidden sm:block" />
          <div className="space-y-1">
            <h4 className="text-xl font-black">Demo Family Learner Account</h4>
            <p className="text-base opacity-85 font-semibold">
              Sign in as <strong>Shanti Devi</strong> (<code className="font-mono text-sm bg-white px-2.5 py-0.5 rounded-full border border-ink-900/15">shanti.devi@boloenglish.com</code>) with password <code className="font-mono text-sm bg-white px-2.5 py-0.5 rounded-full border border-ink-900/15">BoloPass123!</code>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <StudyBuddyDoodle className="w-14 h-14 hidden md:block" />
          <Link
            href="/login"
            className="px-7 py-3.5 rounded-full bg-sunshine-400 text-ink-900 hover:bg-sunshine-300 font-black text-base min-h-[52px] flex items-center shadow-tactile border-2 border-ink-900"
          >
            Sign In with 1-Click →
          </Link>
        </div>
      </section>
    </div>
  );
}
