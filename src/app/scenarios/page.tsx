'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  ShoppingBasket,
  HeartPulse,
  Send,
  Coffee,
  Users,
  Sparkles,
  ArrowRight,
  User,
  Volume2,
  CheckCircle,
} from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import LevelSelector from '@/components/LevelSelector';
import { Pushpin } from '@/components/PlayfulIllustrations';
import { getTierBadge, ProficiencyTier } from '@/lib/curriculum';

const ICON_MAP: Record<string, any> = {
  ShoppingBasket,
  HeartPulse,
  Send,
  Coffee,
  Users,
  MessageCircle,
};

const CARD_THEMES = [
  { bg: 'bg-sunshine-50 border-ink-900', icon: 'bg-sunshine-400 text-ink-900', pin: 'red' as const, tilt: 'md:-rotate-1' },
  { bg: 'bg-emerald-50 border-ink-900', icon: 'bg-emerald-500 text-white', pin: 'blue' as const, tilt: 'md:rotate-1' },
  { bg: 'bg-blush-100 border-ink-900', icon: 'bg-coral-500 text-white', pin: 'yellow' as const, tilt: 'md:-rotate-1' },
  { bg: 'bg-lavender-50 border-ink-900', icon: 'bg-cobalt-500 text-white', pin: 'green' as const, tilt: 'md:rotate-1' },
  { bg: 'bg-tealbrand-50 border-ink-900', icon: 'bg-tealbrand-500 text-white', pin: 'red' as const, tilt: 'md:-rotate-1' },
];

const FALLBACK_SCENARIOS = [
  {
    id: 'sc-sabzi-mandi',
    slug: 'sabzi-mandi',
    title: 'Haggling & Buying Vegetables',
    titleHindi: 'सब्जी मंडी और खरीदारी',
    category: 'DAILY_LIFE',
    difficulty: 'BEGINNER',
    description: 'Ask for fresh tomatoes, check prices per kilo, ask for extra coriander or green chilies, and pay with cash or UPI.',
    descriptionHindi: 'ताज़ी सब्जियों के दाम पूछना, मोलभाव करना, और मुफ्त धनिया-मिर्ची माँगना सीखें।',
    icon: 'ShoppingBasket',
    characterName: 'Ramesh Bhai (Vegetable Vendor)',
    characterNameHindi: 'रमेश भाई (सब्जी विक्रेता)',
    starterAudioText: 'Namaste Mataji! Fresh tomatoes and cauliflower just arrived today. How many kilos do you need?',
    starterAudioHindi: 'नमस्ते माताजी! ताज़े टमाटर और गोभी अभी आए हैं। आपको कितने किलो चाहिए?',
  },
  {
    id: 'sc-family-grandchildren',
    slug: 'family-chat',
    title: 'Casual Conversation with Grandchildren & Family',
    titleHindi: 'बच्चों और परिवार से बातचीत',
    category: 'FAMILY',
    difficulty: 'BEGINNER',
    description: 'Bond with English-speaking grandkids about school exams, cartoon characters, favourite dinner dishes, and bedtime stories.',
    descriptionHindi: 'स्कूल, होमवर्क, गेम्स और पसंदीदा खाने के बारे में बच्चों से प्यार भरी बातचीत करना।',
    icon: 'Users',
    characterName: 'Aarav (Grandson, 9 yrs)',
    characterNameHindi: 'आरव (नाती / पोता, 9 वर्ष)',
    starterAudioText: 'Dadi! Look what drawing I made today in school! Can you see what animal this is?',
    starterAudioHindi: 'दादी! देखिए मैंने आज स्कूल में क्या ड्राइंग बनाई! क्या आप पहचान सकती हैं यह कौन सा जानवर है?',
  },
  {
    id: 'sc-doctor-clinic',
    slug: 'clinic-visit',
    title: 'Talking to a Doctor at a Clinic',
    titleHindi: 'क्लीनिक में डॉक्टर से बातचीत',
    category: 'HEALTH',
    difficulty: 'INTERMEDIATE',
    description: 'Explain symptoms like headache, stomach ache, fever duration, blood pressure, and ask about dosage timings calmly.',
    descriptionHindi: 'डॉक्टर को सिरदर्द, पेट में दर्द, बुखार और बीपी की दवा के बारे में स्पष्ट अंग्रेजी में बताना।',
    icon: 'HeartPulse',
    characterName: 'Dr. Sharma (Physician)',
    characterNameHindi: 'डॉ. शर्मा (पारिवारिक चिकित्सक)',
    starterAudioText: 'Good evening. Please have a seat. How have you been feeling since yesterday?',
    starterAudioHindi: 'नमस्ते। कृपया बैठिए। कल से आपकी तबीयत कैसी लग रही है?',
  },
  {
    id: 'sc-whatsapp-relatives',
    slug: 'whatsapp-relatives',
    title: 'Polite WhatsApp to Relatives',
    titleHindi: 'रिश्तेदारों को व्हाट्सएप संदेश',
    category: 'SOCIAL',
    difficulty: 'INTERMEDIATE',
    description: 'Draft warm, polite messages for weddings, birthdays, congratulations, and family WhatsApp groups with perfect etiquette.',
    descriptionHindi: 'शादी, जन्मदिन या त्यौहारों पर अंग्रेजी में आदरपूर्वक और स्नेह से शुभकामना संदेश भेजना।',
    icon: 'Send',
    characterName: 'Sunita Aunty (Cousin)',
    characterNameHindi: 'सुनीता चाची (पारिवारिक सदस्य)',
    starterAudioText: 'Hello Didi! Are you attending Priya’s wedding reception this Sunday in Delhi?',
    starterAudioHindi: 'नमस्ते दीदी! क्या आप इस रविवार दिल्ली में प्रिया की शादी में आ रही हैं?',
  },
  {
    id: 'sc-cafe-airport',
    slug: 'cafe-airport',
    title: 'Ordering at Cafe & Airport Gate',
    titleHindi: 'कैफे और एयरपोर्ट सहायता',
    category: 'DAILY_LIFE',
    difficulty: 'ADVANCED',
    description: 'Order hot ginger tea or cappuccino with less sugar, ask for washroom directions, and confirm flight gate at Delhi/Mumbai airport.',
    descriptionHindi: 'कैफे में चाय-कॉफ़ी ऑर्डर करना और एयरपोर्ट पर बोर्डिंग गेट व पानी पूछना।',
    icon: 'Coffee',
    characterName: 'Rohan (Barista & Staff)',
    characterNameHindi: 'रोहन (कैफे बरिस्ता)',
    starterAudioText: 'Welcome! What would you like to have today? We have masala tea and mild filter coffee.',
    starterAudioHindi: 'स्वागत है! आप क्या लेना पसंद करेंगे? हमारे पास मसाला चाय और फ़िल्टर कॉफ़ी है।',
  },
];

export default function ScenariosPage() {
  const { highContrast } = useAccessibility();
  const [scenarios, setScenarios] = useState<any[]>(FALLBACK_SCENARIOS);
  const [selectedLevel, setSelectedLevel] = useState<ProficiencyTier>('all');

  useEffect(() => {
    fetch('/api/scenarios')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load scenarios');
        return res.json();
      })
      .then((data) => {
        if (data.scenarios && data.scenarios.length > 0) {
          setScenarios(data.scenarios);
        }
      })
      .catch((err) => {
        console.warn('Using fallback scenarios:', err);
      });
  }, []);

  const filteredScenarios = scenarios.filter((sc) => {
    if (selectedLevel === 'all') return true;
    const diff = (sc.difficulty || 'BEGINNER').toLowerCase();
    return diff === selectedLevel;
  });

  return (
    <div className="space-y-7 py-2 max-w-6xl mx-auto">
      {/* Section Sub-Navigation: 5 Everyday Scenarios + My Word Notebook */}
      <SectionSubNav section="scenarios" />

      {/* Header Banner */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-[3px] transition-all ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-chalkboard-wall text-white border-ink-900 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-black bg-sunshine-400 text-ink-900">
              <Sparkles className="w-4 h-4" />
              <span>दैनिक जीवन की 5 बातचीत &bull; 5 Everyday Situations</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Explore Everyday Scenarios &bull; बोलचाल के विषय
            </h1>
            <p className="text-lg sm:text-xl text-white/95 font-semibold max-w-2xl">
              बिना किसी डर या झिझक के अपनी गति से अंग्रेजी बोलिए। आरती दीदी हर कदम पर आपका मार्गदर्शन करेंगी।
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white text-ink-900 px-4 py-3 rounded-full border-2 border-ink-900 font-black text-sm shadow-tactile shrink-0">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>100% सुरक्षित और दोस्ताना माहौल</span>
          </div>
        </div>
      </div>

      {/* Level Selector Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-base sm:text-lg font-black">
            स्तर चुनें &bull; Choose Proficiency Level:
          </label>
          <span className="text-sm font-bold opacity-65">
            {filteredScenarios.length} {filteredScenarios.length === 1 ? 'scenario' : 'scenarios'} available
          </span>
        </div>
        <LevelSelector
          selectedLevel={selectedLevel}
          onSelectLevel={setSelectedLevel}
          showAllOption={true}
        />
      </div>

      {/* Framed Classroom Corkboard Grid */}
      <div
        className={`p-5 sm:p-8 rounded-[36px] border-[8px] shadow-tactile-lg ${
          highContrast
            ? 'bg-slate-950 border-amber-400'
            : 'bg-corkboard border-wood-200 ring-4 ring-ink-900'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredScenarios.map((sc, index) => {
            const IconComp = ICON_MAP[sc.icon] || MessageCircle;
            const targetUrl = `/scenarios/${sc.slug || sc.id}`;
            const tier = getTierBadge(sc.difficulty || 'BEGINNER');
            const theme = CARD_THEMES[index % CARD_THEMES.length];

            return (
              <div
                key={sc.id || sc.slug}
                className={`relative rounded-[24px] border-[3px] p-6 pt-8 flex flex-col justify-between transition-all duration-200 hover:rotate-0 hover:-translate-y-1 ${
                  theme.tilt
                } ${
                  highContrast
                    ? 'bg-black border-white text-white hover:border-emerald-400'
                    : `${theme.bg} shadow-polaroid text-ink-900`
                }`}
              >
                <Pushpin color={theme.pin} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 border-ink-900 shadow-sm ${
                        highContrast ? 'bg-emerald-400 text-black' : theme.icon
                      }`}
                    >
                      <IconComp className="w-8 h-8" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${tier.classes}`}>
                        {tier.label}
                      </span>
                      <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white text-ink-900 border border-ink-900/20">
                        Topic {index + 1}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-black leading-snug">{sc.title}</h2>
                    <p className="text-lg font-extrabold text-chalkboard-800 mt-1">{sc.titleHindi}</p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white/90 border border-ink-900/15">
                    <User className="w-4 h-4 text-cobalt-600" />
                    <span>
                      Partner: <strong>{sc.characterName}</strong> ({sc.characterNameHindi})
                    </span>
                  </div>

                  <p className="text-base opacity-85 font-semibold leading-relaxed">{sc.description}</p>
                  <p className="text-sm opacity-70 font-medium italic">&ldquo;{sc.descriptionHindi}&rdquo;</p>

                  {sc.starterAudioText && (
                    <div className="p-4 rounded-2xl border-2 border-ink-900/15 bg-white/90 text-sm space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black flex items-center gap-1.5 text-xs uppercase tracking-wide text-chalkboard-800">
                          <Volume2 className="w-4 h-4" />
                          Starter Question &bull; शुरुआत
                        </span>
                        <SpeechPlayer
                          text={sc.starterAudioText}
                          label="Play Audio"
                          className="!py-1 !px-3 !text-xs !min-h-[36px]"
                        />
                      </div>
                      <p className="font-bold">&ldquo;{sc.starterAudioText}&rdquo;</p>
                      <p className="text-xs opacity-65 font-semibold">{sc.starterAudioHindi}</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-4 border-t-2 border-ink-900/10">
                  <Link
                    href={targetUrl}
                    className={`w-full py-4 px-6 rounded-full font-black text-lg min-h-[56px] flex items-center justify-center gap-3 transition-all border-2 border-ink-900 ${
                      highContrast
                        ? 'bg-emerald-400 text-black hover:bg-emerald-300 border-white'
                        : 'bg-ink-900 text-sunshine-300 hover:bg-cobalt-600 hover:text-white shadow-tactile'
                    }`}
                  >
                    <MessageCircle className="w-6 h-6" />
                    <span>Start Conversation &bull; बातचीत शुरू करें</span>
                    <ArrowRight className="w-5 h-5 ml-auto" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
