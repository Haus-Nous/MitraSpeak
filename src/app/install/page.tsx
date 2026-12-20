'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Smartphone, Download, Share, PlusSquare, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export default function InstallPage() {
  const { highContrast } = useAccessibility();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    ) {
      setInstalled(true);
    }

    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstalled(true);
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-2">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-black bg-white border-2 border-ink-900/15 text-ink-900 hover:bg-sunshine-100 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>डैशबोर्ड पर वापस जाएँ &bull; Back to Home</span>
      </Link>

      <div
        className={`p-8 rounded-[32px] border-2 text-center ${
          highContrast ? 'bg-slate-900 border-emerald-400' : 'bg-tealbrand-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="w-20 h-20 rounded-[24px] bg-sunshine-400 text-ink-900 border-2 border-ink-900 mx-auto flex items-center justify-center mb-4 shadow-tactile">
          <Smartphone className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-black">BoloEnglish AI ऐप डाउनलोड करें</h1>
        <p className="text-base text-sunshine-200 font-black mt-1">
          Install App on your Android or iPhone
        </p>
        <p className="text-sm text-white/90 font-semibold mt-2 max-w-md mx-auto">
          बिना किसी Google Play Store या App Store के झंझट के, सीधे अपने मोबाइल पर असली ऐप की तरह चलाएँ!
        </p>

        {deferredPrompt && (
          <div className="mt-6">
            <button
              onClick={handleInstall}
              className="w-full sm:w-auto px-8 py-4 bg-sunshine-400 hover:bg-sunshine-300 text-ink-900 font-black text-lg rounded-full border-2 border-ink-900 shadow-tactile inline-flex items-center justify-center gap-3 transition-transform active:scale-95"
            >
              <Download className="w-6 h-6" />
              <span>फ़ोन में इंस्टॉल करें &bull; 1-Tap Install</span>
            </button>
          </div>
        )}

        {installed && (
          <div className="mt-6 p-4 rounded-2xl bg-white text-emerald-800 border-2 border-ink-900 font-black flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>बधाई! BoloEnglish AI पहले से आपके फ़ोन में इंस्टॉल है।</span>
          </div>
        )}
      </div>

      <div className="p-6 rounded-[28px] border-2 border-ink-900/15 bg-white shadow-card space-y-4">
        <div className="flex items-center gap-3 border-b-2 pb-3 border-cream-200">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs">
            Android Phones
          </span>
          <h2 className="text-lg font-black">Android Chrome पर कैसे इंस्टॉल करें?</h2>
        </div>

        <ol className="space-y-3 text-sm font-semibold">
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-tealbrand-500 text-white font-black flex items-center justify-center shrink-0">1</span>
            <div>अपने फ़ोन के Chrome ब्राउज़र में ऊपर दाएँ कोने में <strong>तीन बिंदु (⋮)</strong> दबाएँ।</div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-tealbrand-500 text-white font-black flex items-center justify-center shrink-0">2</span>
            <div>मेनू में <strong>&apos;Install App&apos;</strong> या <strong>&apos;Add to Home screen&apos; (होम स्क्रीन पर जोड़ें)</strong> दबाएँ।</div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-tealbrand-500 text-white font-black flex items-center justify-center shrink-0">3</span>
            <div><strong>&apos;Install&apos;</strong> पर क्लिक करें। BoloEnglish AI का आइकन आपके मोबाइल ऐप्स में आ जाएगा!</div>
          </li>
        </ol>
      </div>

      <div className="p-6 rounded-[28px] border-2 border-ink-900/15 bg-lavender-100 shadow-card space-y-4">
        <div className="flex items-center gap-3 border-b-2 pb-3 border-lavender-200">
          <span className="px-3 py-1 rounded-full bg-cobalt-500 text-white font-black text-xs">
            Apple iPhone &amp; iPad
          </span>
          <h2 className="text-lg font-black">iPhone Safari पर कैसे इंस्टॉल करें?</h2>
        </div>

        <ol className="space-y-3 text-sm font-semibold">
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-cobalt-500 text-white font-black flex items-center justify-center shrink-0">1</span>
            <div>Safari ब्राउज़र में नीचे बीच में मौजूद <strong>शेयर बटन</strong> (<Share className="inline w-4 h-4 mx-1 text-cobalt-600" /> Share) दबाएँ।</div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-cobalt-500 text-white font-black flex items-center justify-center shrink-0">2</span>
            <div>मेनू को थोड़ा नीचे खिसकाकर <strong>&apos;Add to Home Screen&apos;</strong> (<PlusSquare className="inline w-4 h-4 mx-1 text-cobalt-600" /> होम स्क्रीन में जोड़ें) चुनें।</div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-cobalt-500 text-white font-black flex items-center justify-center shrink-0">3</span>
            <div>ऊपर दाएँ कोने में <strong>&apos;Add&apos; (जोड़ें)</strong> दबाएँ। BoloEnglish ऐप तुरंत आपकी स्क्रीन पर तैयार है!</div>
          </li>
        </ol>
      </div>
    </div>
  );
}
