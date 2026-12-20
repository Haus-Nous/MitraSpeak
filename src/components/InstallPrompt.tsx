'use client';

import React, { useState, useEffect } from 'react';
import { Download, Smartphone, Share, PlusSquare, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    ) {
      setIsStandalone(true);
      return;
    }

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setShowModal(false);
      }
    } else {
      setShowModal(true);
    }
  };

  if (isStandalone) return null;

  return (
    <>
      {!dismissed && (
        <aside
          role="region"
          aria-label="Install Mobile App"
          className="bg-gradient-to-r from-tealbrand-600 via-tealbrand-500 to-cobalt-500 text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-3 text-sm border-b-2 border-ink-900/10"
        >
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-sunshine-400 text-ink-900 rounded-xl shadow-sm">
              <Smartphone className="w-4 h-4" />
            </span>
            <div>
              <p className="font-black text-white text-xs sm:text-sm">
                📲 BoloEnglish AI अपने फ़ोन में डाउनलोड करें • Install on Phone
              </p>
              <p className="text-[11px] text-white/90 hidden sm:block font-medium">
                सीधे अपनी मोबाइल स्क्रीन पर 1-क्लिक में खोलें और रोज़ आरती दीदी से सीखें
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleInstallClick}
              className="!min-h-[40px] px-4 py-1.5 bg-sunshine-400 hover:bg-sunshine-300 text-ink-900 font-black rounded-full text-xs flex items-center gap-1.5 transition-transform active:scale-95 shadow-tactile"
            >
              <Download className="w-3.5 h-3.5" />
              <span>इंस्टॉल करें</span>
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="!min-h-[36px] p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/15"
              title="Close banner"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-cream-50 max-w-md w-full rounded-[32px] p-6 sm:p-8 shadow-2xl border-2 border-ink-900 text-ink-900 relative">
            <button
              onClick={() => setShowModal(false)}
              className="!min-h-[40px] absolute top-4 right-4 p-2 text-ink-900/60 hover:text-ink-900 rounded-full hover:bg-cream-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-sunshine-400 text-ink-900 mx-auto flex items-center justify-center mb-3 border-2 border-ink-900 shadow-tactile">
                <Smartphone className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black">फ़ोन में ऐप इंस्टॉल करें</h2>
              <p className="text-sm text-ink-900/65 font-bold mt-1">
                Install BoloEnglish AI on your Phone
              </p>
            </div>

            {isIOS ? (
              <div className="space-y-4 bg-lavender-100 p-5 rounded-2xl border-2 border-lavender-300 text-sm">
                <p className="font-black text-cobalt-700">
                  iPhone / iPad पर 3 आसान चरण:
                </p>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-cobalt-500 text-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    Safari में नीचे <strong>शेयर बटन</strong> (
                    <Share className="inline w-4 h-4 mx-1" />
                    Share icon) दबाएँ।
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-cobalt-500 text-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    नीचे स्क्रॉल करें और <strong>&apos;होम स्क्रीन में जोड़ें&apos;</strong> (
                    <PlusSquare className="inline w-4 h-4 mx-1" />
                    Add to Home Screen) चुनें।
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-cobalt-500 text-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    ऊपर दाएँ कोने में <strong>&apos;जोड़ें&apos; (Add)</strong> दबाएँ। ऐप आपकी स्क्रीन पर
                    दिखाई देगा!
                  </div>
                </div>
              </div>
            ) : deferredPrompt ? (
              <div className="text-center space-y-4">
                <p className="text-sm text-ink-900/75 font-medium">
                  नीचे दिए गए बटन पर क्लिक करें। आपका ब्राउज़र इसे एक ऐप की तरह इंस्टॉल कर देगा।
                </p>
                <button
                  onClick={handleInstallClick}
                  className="w-full py-4 bg-cobalt-500 hover:bg-cobalt-600 text-white font-black text-lg rounded-full shadow-tactile flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Download className="w-5 h-5" />
                  <span>अभी इंस्टॉल करें • Install Now</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4 bg-tealbrand-50 p-5 rounded-2xl border-2 border-tealbrand-200 text-sm">
                <p className="font-black text-tealbrand-700">
                  Android Chrome पर 2 आसान चरण:
                </p>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-tealbrand-500 text-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    Chrome ब्राउज़र में ऊपर दाएँ कोने में <strong>तीन बिंदु (⋮)</strong> दबाएँ।
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-tealbrand-500 text-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <strong>&apos;ऐप इंस्टॉल करें&apos; (Install App)</strong> या <strong>&apos;होम स्क्रीन में जोड़ें&apos; (Add to Home screen)</strong> चुनें।
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowModal(false)}
              className="mt-6 w-full py-3 bg-ink-900 text-white font-black rounded-full text-sm hover:bg-ink-950"
            >
              समझ गया / बंद करें • Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
