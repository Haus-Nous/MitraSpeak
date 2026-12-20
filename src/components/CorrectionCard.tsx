'use client';

import React, { useState } from 'react';
import { Sparkles, BookmarkPlus, Check, Lightbulb } from 'lucide-react';
import SpeechPlayer from './SpeechPlayer';
import { useAccessibility } from './ui/AccessibilityProvider';

interface CorrectionCardProps {
  originalText: string;
  correctedSentence?: string | null;
  explanationHindi?: string | null;
  clarityScore?: number | null;
  onBookmark?: (phrase: string, meaningHindi: string) => void;
}

export default function CorrectionCard({
  correctedSentence,
  explanationHindi,
  clarityScore = 88,
  onBookmark,
}: CorrectionCardProps) {
  const { highContrast } = useAccessibility();
  const [bookmarked, setBookmarked] = useState(false);

  if (!correctedSentence && !explanationHindi) {
    return null;
  }

  const handleBookmark = () => {
    if (onBookmark && correctedSentence && explanationHindi) {
      onBookmark(correctedSentence, explanationHindi);
      setBookmarked(true);
      setTimeout(() => setBookmarked(false), 3000);
    }
  };

  return (
    <div
      role="region"
      aria-label="Aarti Didi English Improvement Tip"
      className={`mt-2 p-4 sm:p-5 rounded-[24px] border-2 transition-all ${
        highContrast
          ? 'bg-slate-900 border-amber-400 text-amber-100'
          : 'bg-sunshine-50 border-sunshine-400 text-ink-900 shadow-tactile'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b-2 border-sunshine-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-sunshine-400 text-ink-900 flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-ink-900">
              आरती दीदी का सुझाव &bull; English Polish
            </h4>
            <span className="text-[11px] opacity-70 font-bold">
              स्नेहपूर्ण और स्वाभाविक तरीका (Gentle &amp; Natural)
            </span>
          </div>
        </div>

        {clarityScore && (
          <span className="px-3 py-1 rounded-full text-xs font-black bg-tealbrand-500 text-white shadow-sm">
            {clarityScore}% शुद्धता
          </span>
        )}
      </div>

      {correctedSentence && (
        <div className="mb-3 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black opacity-70 uppercase tracking-wider">
              अधिक स्वाभाविक तरीका (Try saying this):
            </span>
            <SpeechPlayer
              text={correctedSentence}
              label="सुनिए"
              className="!px-3 !py-1 !min-h-[38px] !min-w-[38px] !text-xs !bg-cobalt-500 hover:!bg-cobalt-600"
            />
          </div>
          <p className="text-base sm:text-lg font-black text-ink-900 bg-white p-3 rounded-2xl border-2 border-sunshine-300">
            &ldquo;{correctedSentence}&rdquo;
          </p>
        </div>
      )}

      {explanationHindi && (
        <div className="flex items-start gap-2 text-xs sm:text-sm font-bold leading-relaxed mb-3">
          <Lightbulb className="w-4 h-4 text-coral-500 shrink-0 mt-0.5" />
          <span>{explanationHindi}</span>
        </div>
      )}

      {onBookmark && correctedSentence && (
        <div className="pt-2.5 border-t-2 border-sunshine-200 flex justify-end">
          <button
            type="button"
            onClick={handleBookmark}
            disabled={bookmarked}
            className={`!min-h-[42px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black transition-all ${
              bookmarked
                ? 'bg-emerald-500 text-white'
                : 'bg-white border-2 border-ink-900/15 hover:bg-lavender-100 text-ink-900 shadow-sm'
            }`}
          >
            {bookmarked ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>शब्दकोश में सुरक्षित! (Saved)</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5 text-cobalt-500" />
                <span>शब्दकोश में जोड़ें (Save Phrase)</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
