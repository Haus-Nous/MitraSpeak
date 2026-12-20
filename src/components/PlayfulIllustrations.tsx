'use client';

import React from 'react';

export function WordOfDayBirdBadge({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      {/* White spiky starburst backdrop (Template 3 motif) */}
      <polygon
        points="80,6 96,30 124,18 122,46 152,52 134,76 154,98 126,108 134,136 106,128 96,154 78,132 54,150 52,122 24,128 34,100 8,90 28,68 12,42 42,42 40,14 66,30"
        fill="#FFFFFF"
      />
      {/* Cheerful Coral-Blue Bird */}
      <g transform="translate(36, 38)">
        {/* Tail */}
        <path d="M12 52 L2 44 L8 60 Z" fill="#1F191C" />
        {/* Body */}
        <ellipse cx="44" cy="48" rx="26" ry="22" fill="#FF6B57" />
        {/* Wing */}
        <path d="M28 45 Q44 30 58 46 Q46 62 28 45 Z" fill="#1F191C" />
        <path d="M33 46 Q45 36 54 46 Q44 55 33 46 Z" fill="#4361EE" />
        {/* Head */}
        <circle cx="58" cy="30" r="15" fill="#FF6B57" />
        {/* White eye patch */}
        <circle cx="62" cy="27" r="6" fill="#FFFFFF" />
        <circle cx="63" cy="27" r="2.8" fill="#1F191C" />
        {/* Beak */}
        <polygon points="72,27 86,31 72,36" fill="#FFCA3A" />
        {/* Legs */}
        <line x1="40" y1="68" x2="38" y2="82" stroke="#1F191C" strokeWidth="3" strokeLinecap="round" />
        <line x1="52" y1="68" x2="54" y2="82" stroke="#1F191C" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CelebrationCrownBadge({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      {/* Confetti sparkles */}
      <circle cx="28" cy="34" r="5" fill="#FFCA3A" />
      <circle cx="134" cy="40" r="4" fill="#4361EE" />
      <polygon points="24,108 32,102 36,112" fill="#FF6B57" />
      <polygon points="132,110 142,104 140,116" fill="#00A8B5" />
      <path d="M80 14 L83 22 L91 25 L83 28 L80 36 L77 28 L69 25 L77 22 Z" fill="#FFCA3A" />
      {/* Crown */}
      <path
        d="M34 106 L28 56 L58 76 L80 44 L102 76 L132 56 L126 106 Z"
        fill="#FFCA3A"
        stroke="#1F191C"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="34" y="106" width="92" height="16" rx="6" fill="#4361EE" stroke="#1F191C" strokeWidth="4" />
      {/* Crown jewels */}
      <circle cx="28" cy="52" r="6" fill="#FF6B57" stroke="#1F191C" strokeWidth="3" />
      <circle cx="80" cy="40" r="7" fill="#00A8B5" stroke="#1F191C" strokeWidth="3" />
      <circle cx="132" cy="52" r="6" fill="#FF6B57" stroke="#1F191C" strokeWidth="3" />
    </svg>
  );
}

export function StudyBuddyDoodle({ className = 'w-32 h-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      {/* Soft pastel circle behind */}
      <circle cx="80" cy="84" r="58" fill="#FCE7EC" />
      {/* Floating stars */}
      <path d="M126 24 L129 32 L137 35 L129 38 L126 46 L123 38 L115 35 L123 32 Z" fill="#F472B6" />
      <circle cx="30" cy="42" r="4" fill="#FFCA3A" />
      <circle cx="134" cy="96" r="4" fill="#4361EE" />
      {/* Open Book */}
      <path
        d="M28 96 L78 86 L78 134 L28 142 Z"
        fill="#1F191C"
        stroke="#1F191C"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M132 96 L82 86 L82 134 L132 142 Z"
        fill="#1F191C"
        stroke="#1F191C"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="74" y="86" width="12" height="48" rx="3" fill="#F472B6" />
      {/* Cute Character peeking over book */}
      <circle cx="80" cy="62" r="22" fill="#FFFFFF" stroke="#1F191C" strokeWidth="3.5" />
      {/* Hair */}
      <path d="M56 62 Q58 34 80 34 Q102 34 104 62 Q94 46 80 48 Q66 46 56 62 Z" fill="#1F191C" />
      {/* Eyes & Smile */}
      <circle cx="72" cy="62" r="2.5" fill="#1F191C" />
      <circle cx="88" cy="62" r="2.5" fill="#1F191C" />
      <path d="M75 70 Q80 75 85 70" fill="none" stroke="#1F191C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Blush */}
      <circle cx="65" cy="67" r="3.5" fill="#F472B6" opacity="0.5" />
      <circle cx="95" cy="67" r="3.5" fill="#F472B6" opacity="0.5" />
    </svg>
  );
}

export function FriendlyBotBadge({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#EAE6FF" />
      <line x1="50" y1="14" x2="50" y2="24" stroke="#1F191C" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="12" r="5" fill="#FFCA3A" stroke="#1F191C" strokeWidth="2.5" />
      <rect x="24" y="26" width="52" height="44" rx="18" fill="#FFFFFF" stroke="#1F191C" strokeWidth="4" />
      <rect x="33" y="37" width="34" height="22" rx="10" fill="#1F191C" />
      <circle cx="43" cy="48" r="4.5" fill="#FFCA3A" />
      <circle cx="57" cy="48" r="4.5" fill="#00A8B5" />
      <path d="M36 74 Q50 84 64 74" fill="none" stroke="#FF6B57" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function CardWaveOverlay({ color = 'rgba(255,255,255,0.12)' }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 320 120"
      className="absolute right-0 bottom-0 w-48 h-28 pointer-events-none select-none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M30,120 C90,40 180,100 240,30 C275,-10 305,20 320,10 L320,120 Z"
        fill={color}
      />
      <circle cx="265" cy="45" r="18" fill={color} />
    </svg>
  );
}
