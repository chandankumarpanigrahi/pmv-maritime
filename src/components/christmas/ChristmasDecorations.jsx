"use client";

import React, { useState } from "react";
import { useChristmas } from "./ChristmasContext";
import SnowCap from "./SnowCap";

/**
 * Compact animated SVG Christmas tree with twinkling bulbs and golden star.
 */
export function MiniChristmasTree({ className = "w-12 h-14" }) {
  const isChristmas = useChristmas();
  if (!isChristmas) return null;

  return (
    <svg
      viewBox="0 0 64 76"
      aria-hidden="true"
      className={`pointer-events-none select-none christmas-hide-print ${className}`}
    >
      {/* Trunk */}
      <rect x="27" y="61" width="10" height="10" rx="1.5" fill="#7C4A2D" />
      {/* Snow base */}
      <ellipse cx="32" cy="71" rx="18" ry="3.5" fill="#E0F2FE" />

      {/* Bottom foliage tier */}
      <path
        d="M32 30 L54 61 C44 64 20 64 10 61 Z"
        fill="#14532D"
      />
      <path
        d="M14 58 C20 60 26 57 32 59 C38 61 44 57 51 59"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Middle foliage tier */}
      <path
        d="M32 19 L50 45 C42 47 22 47 14 45 Z"
        fill="#166534"
      />
      <path
        d="M18 42 C24 44 28 41 34 43 C39 45 43 42 47 43"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Top foliage tier */}
      <path
        d="M32 10 L44 29 C38 31 26 31 20 29 Z"
        fill="#15803D"
      />
      <path
        d="M23 27 C27 29 31 26 35 28 C38 29 40 27 42 28"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Star on top */}
      <path
        d="M32 2 L34.2 6.8 L39.5 7.4 L35.5 11 L36.6 16.2 L32 13.5 L27.4 16.2 L28.5 11 L24.5 7.4 L29.8 6.8 Z"
        fill="#FACC15"
        className="animate-tree-twinkle"
      />

      {/* Twinkling ornaments */}
      <circle cx="28" cy="24" r="2.2" fill="#EF4444" className="animate-tree-twinkle" />
      <circle cx="37" cy="26" r="2" fill="#FACC15" className="animate-tree-twinkle" style={{ animationDelay: "0.4s" }} />
      <circle cx="24" cy="37" r="2.3" fill="#38BDF8" className="animate-tree-twinkle" style={{ animationDelay: "0.8s" }} />
      <circle cx="34" cy="39" r="2.4" fill="#EF4444" className="animate-tree-twinkle" style={{ animationDelay: "0.2s" }} />
      <circle cx="42" cy="40" r="2.1" fill="#FACC15" className="animate-tree-twinkle" style={{ animationDelay: "1.1s" }} />
      <circle cx="20" cy="53" r="2.4" fill="#FACC15" className="animate-tree-twinkle" style={{ animationDelay: "0.5s" }} />
      <circle cx="31" cy="52" r="2.6" fill="#38BDF8" className="animate-tree-twinkle" style={{ animationDelay: "0.9s" }} />
      <circle cx="43" cy="54" r="2.4" fill="#EF4444" className="animate-tree-twinkle" style={{ animationDelay: "0.3s" }} />
    </svg>
  );
}

/**
 * Miniature Santa + reindeer sleigh gliding periodically across the upper sky.
 */
export function MiniSantaSleigh() {
  const isChristmas = useChristmas();
  if (!isChristmas) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-16 md:top-20 left-0 z-[9997] pointer-events-none christmas-hide-print animate-santa-sleigh"
    >
      <svg viewBox="0 0 180 56" className="w-36 md:w-44 h-auto drop-shadow-[0_3px_6px_rgba(0,0,0,0.22)]">
        {/* Sparkle trail */}
        <circle cx="8" cy="34" r="1.8" fill="#FDE047" opacity="0.7" />
        <circle cx="17" cy="29" r="2.2" fill="#BAE6FD" opacity="0.8" />
        <circle cx="24" cy="37" r="1.5" fill="#FDE047" opacity="0.85" />

        {/* Sleigh runners */}
        <path
          d="M34 45 L82 45 C89 45, 92 40, 88 36"
          stroke="#FACC15"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M44 39 L42 45 M72 39 L74 45" stroke="#FACC15" strokeWidth="2" />

        {/* Sleigh body */}
        <path
          d="M34 26 L79 28 C84 28, 86 38, 76 40 L40 40 C33 40, 31 32, 34 26 Z"
          fill="#AD1D41"
          stroke="#FACC15"
          strokeWidth="1.2"
        />

        {/* Gift sack */}
        <circle cx="44" cy="24" r="7" fill="#15803D" />
        <rect x="48" y="18" width="6" height="6" fill="#38BDF8" />

        {/* Mini Santa in sleigh */}
        <circle cx="62" cy="25" r="7" fill="#DC2626" />
        <circle cx="63" cy="16" r="5" fill="#FDE68A" />
        {/* Beard */}
        <path d="M58 17 C59 23, 67 23, 68 17 Z" fill="#FFFFFF" />
        {/* Hat */}
        <path d="M58 13 L63 5 L68 13 Z" fill="#DC2626" />
        <rect x="57.5" y="12" width="11" height="2.6" rx="1.3" fill="#FFFFFF" />
        <circle cx="63" cy="5" r="2" fill="#FFFFFF" />

        {/* Reins */}
        <path
          d="M78 30 C95 33, 112 31, 132 23"
          stroke="#FDE047"
          strokeWidth="1.2"
          strokeDasharray="2 1.5"
          fill="none"
        />

        {/* Reindeer */}
        <g transform="translate(120, 10)">
          {/* Legs */}
          <path d="M12 24 L8 34 M18 24 L21 34 M28 24 L25 34 M32 24 L37 32" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="22" cy="20" rx="13" ry="6.5" fill="#92400E" />
          {/* Neck & Head */}
          <path d="M31 18 L37 9 L44 11 C46 13, 44 17, 39 17 Z" fill="#92400E" />
          {/* Antlers */}
          <path d="M37 9 L35 2 M36 5 L32 4 M39 9 L42 2 M41 5 L45 4" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
          {/* Red Rudolph nose */}
          <circle cx="45" cy="12" r="2.2" fill="#EF4444" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Playful interactive corner widget (bottom-left) featuring a small waving Santa
 * and twinkling mini tree on a snow-capped ledge.
 */
export function ChristmasCorner() {
  const isChristmas = useChristmas();
  const [dismissed, setDismissed] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  if (!isChristmas || dismissed) return null;

  const handleSantaPlay = () => {
    setHopping(true);
    setShowGreeting(true);
    setTimeout(() => setHopping(false), 750);
    setTimeout(() => setShowGreeting(false), 3200);
  };

  return (
    <div className="fixed left-3 bottom-4 md:left-5 md:bottom-5 z-[9990] hidden sm:flex flex-col items-start christmas-hide-print">
      {/* Cheerful Speech Bubble */}
      {showGreeting && (
        <div className="mb-2 ml-2 px-3 py-1.5 bg-white border border-gray-200 shadow-lg text-[11px] font-bold text-secondary-dark tracking-wide relative animate-fadeIn">
          Ho! Ho! Ho! Merry Christmas!
          <span className="absolute -bottom-1.5 left-5 w-2.5 h-2.5 bg-white border-r border-b border-gray-200 rotate-45" />
        </div>
      )}

      {/* Snow-capped mini stage */}
      <div className="relative flex items-end gap-1.5 bg-sky-950/90 backdrop-blur-md border border-sky-800/80 px-3 pt-3 pb-1.5 shadow-xl">
        <SnowCap
          variant="medium"
          className="absolute -top-2.5 left-0 w-full h-5"
        />

        {/* Dismiss button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide Christmas widget"
          title="Hide"
          className="absolute -top-2 -right-2 w-5 h-5 bg-white hover:bg-primary hover:text-white text-gray-600 border border-gray-200 text-[11px] font-bold flex items-center justify-center shadow cursor-pointer transition-colors z-10"
        >
          ×
        </button>

        {/* Mini Tree */}
        <MiniChristmasTree className="w-10 h-12 shrink-0" />

        {/* Playful Mini Santa */}
        <button
          type="button"
          onClick={handleSantaPlay}
          title="Click Santa!"
          aria-label="Play with mini Santa"
          className={`cursor-pointer focus:outline-none transition-transform hover:scale-105 ${hopping ? "animate-santa-hop" : "animate-santa-bob"
            }`}
        >
          <svg viewBox="0 0 60 66" className="w-11 h-12">
            {/* Boots */}
            <rect x="19" y="55" width="8" height="6" rx="2" fill="#1F2937" />
            <rect x="33" y="55" width="8" height="6" rx="2" fill="#1F2937" />

            {/* Waving Left Arm */}
            <g className="animate-santa-wave">
              <path
                d="M17 34 L7 23"
                stroke="#DC2626"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx="6.5" cy="22" r="3.5" fill="#FFFFFF" />
            </g>

            {/* Right Arm */}
            <path
              d="M43 34 L50 42"
              stroke="#DC2626"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="51" cy="43" r="3.5" fill="#FFFFFF" />

            {/* Suit Body */}
            <rect x="16" y="29" width="28" height="26" rx="10" fill="#DC2626" />
            {/* White trim & belt */}
            <rect x="27.5" y="29" width="5" height="24" fill="#FFFFFF" />
            <rect x="16" y="42" width="28" height="4.5" fill="#111827" />
            <rect x="26.5" y="41" width="7" height="6.5" rx="1" fill="none" stroke="#FACC15" strokeWidth="1.6" />
            <rect x="15" y="52" width="30" height="4.5" rx="2" fill="#FFFFFF" />

            {/* Head */}
            <circle cx="30" cy="20" r="9" fill="#FDE68A" />
            {/* Rosy cheeks & eyes */}
            <circle cx="26.5" cy="18.5" r="1.1" fill="#1F2937" />
            <circle cx="33.5" cy="18.5" r="1.1" fill="#1F2937" />
            <circle cx="24.5" cy="21" r="1.6" fill="#FCA5A5" />
            <circle cx="35.5" cy="21" r="1.6" fill="#FCA5A5" />
            {/* Beard */}
            <path d="M21 21 C22 33, 38 33, 39 21 C34 24, 26 24, 21 21 Z" fill="#FFFFFF" />
            <circle cx="30" cy="20.5" r="1.8" fill="#F87171" />

            {/* Santa Hat */}
            <path d="M21 15 L30 3 L39 15 Z" fill="#DC2626" />
            <rect x="19.5" y="13" width="21" height="4.2" rx="2.1" fill="#FFFFFF" />
            <circle cx="30" cy="3" r="2.8" fill="#FFFFFF" />
          </svg>
        </button>
      </div>
    </div>
  );
}
