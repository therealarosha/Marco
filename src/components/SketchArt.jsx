import React, { memo } from 'react';

/**
 * Hand-drawn chalk & ink version of the MARCO title-bar emblem (M. + Signal Orange tally dot).
 */
export const SketchLogoMark = memo(function SketchLogoMark({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle construction cross-ticks */}
      <path
        d="M5 20 H14 M86 20 H95 M5 80 H14 M86 80 H95 M20 5 V14 M80 5 V14 M20 86 V95 M80 86 V95"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Hand-drawn rounded square border */}
      <path
        d="M22 10 C42 9.2, 60 10.6, 78 10 C86 10.2, 90 14, 90 22 C90.6 42, 89.4 60, 90 78 C89.8 86, 86 90, 78 90 C58 90.6, 40 89.4, 22 90 C14 89.8, 10 86, 10 78 C9.4 58, 10.6 40, 10 22 C10.2 14, 14 10.2, 22 10 Z"
        fill="#09090b"
        stroke="#FAFAFA"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hand-sketched geometric M */}
      <path
        d="M29 70 L29.5 31 L38 31.2 L50 53 L62.2 31 L70.5 31.3 L71 70 L62.5 70 L62.2 46 L51.5 66.5 L48.5 66.5 L37.8 46 L37.5 70 Z"
        fill="#FAFAFA"
        stroke="#FAFAFA"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Signal Orange hand-brushed tally dot */}
      <circle cx="73" cy="27" r="8.5" fill="var(--accent, #FF4D00)" />
      <circle
        cx="73"
        cy="27"
        r="10.5"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="6 4"
      />
    </svg>
  );
});

/**
 * Hand-drawn Signal Orange underline stroke for highlighted phrases.
 */
export const SketchUnderline = memo(function SketchUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 12"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 8.5 Q 55 3.5, 110 7.2 T 218 5.2"
        stroke="var(--accent, #FF4D00)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M12 10.5 Q 85 7.5, 165 9.2"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Architectural hand-ruled hairline divider between sections.
 */
export const SketchDivider = memo(function SketchDivider({ label = '' }) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-2 flex items-center gap-4 select-none" aria-hidden="true">
      <svg viewBox="0 0 400 8" preserveAspectRatio="none" className="h-2 flex-1 opacity-25">
        <path
          d="M0 4.5 Q 100 2.5, 200 4.2 T 400 3.8"
          fill="none"
          stroke="#FAFAFA"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      {label ? (
        <span className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase shrink-0">
          {label}
        </span>
      ) : (
        <span className="w-1.5 h-1.5 rounded-full bg-accent/70 shrink-0" />
      )}
      <svg viewBox="0 0 400 8" preserveAspectRatio="none" className="h-2 flex-1 opacity-25">
        <path
          d="M0 3.8 Q 100 5.5, 200 3.9 T 400 4.4"
          fill="none"
          stroke="#FAFAFA"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
});

/**
 * Hand-drawn discipline icons matching the MARCO Pillars specification sheet.
 */
export const SketchPillarIcon = memo(function SketchPillarIcon({ index = 0, className = 'w-11 h-11' }) {
  switch (index % 4) {
    case 0:
      // 01 RESOLVE — Suspension bridge cables & solid knot
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 22 Q 20 34, 32 34 Q 44 34, 56 22"
            stroke="#FAFAFA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M8 28 L56 28 M16 25 V39 M24 31 V39 M40 31 V39 M48 25 V39 M8 39 H56"
            stroke="#FAFAFA"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="32" cy="34" r="4.5" fill="#101012" stroke="var(--accent, #FF4D00)" strokeWidth="2" />
          <path d="M29 45 L32 39 L35 45" stroke="var(--accent, #FF4D00)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 1:
      // 02 RIGOR — Compass, ruler & atomic orbital
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="32"
            cy="32"
            rx="22"
            ry="9"
            transform="rotate(-28 32 32)"
            stroke="#FAFAFA"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="22"
            ry="9"
            transform="rotate(28 32 32)"
            stroke="#FAFAFA"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path
            d="M32 14 L21 48 M32 14 L43 48 M24 36 H40"
            stroke="#FAFAFA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="32" cy="14" r="2.8" fill="var(--accent, #FF4D00)" />
        </svg>
      );
    case 2:
      // 03 VELOCITY — Terminal frame with Signal Orange bolt
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="10"
            y="14"
            width="44"
            height="34"
            rx="4"
            stroke="#FAFAFA"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
          <path d="M10 23 H54" stroke="#FAFAFA" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M16 31 L21 35 L16 39" stroke="#FAFAFA" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M36 26 L29 36 H35 L32 45 L41 34 H35 Z"
            fill="var(--accent, #FF4D00)"
            stroke="var(--accent, #FF4D00)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 3:
    default:
      // 04 CINEMA — Viewfinder frame with REC dot
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 23 V16 H20 M44 16 H52 V23 M12 41 V48 H20 M44 48 H52 V41"
            stroke="#FAFAFA"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M32 25 V39 M25 32 H39" stroke="#FAFAFA" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="44" cy="23" r="3" fill="var(--accent, #FF4D00)" />
        </svg>
      );
  }
});

/**
 * Hand-drawn bridge-to-lens subtle watermark sketch for Hero / Brand headers.
 */
export const SketchBridgeHorizon = memo(function SketchBridgeHorizon({ className = '' }) {
  return (
    <svg viewBox="0 0 600 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 96 Q 150 92, 300 95 T 580 94"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.65"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M70 95 V24 M70 28 Q 160 74, 250 28 M250 94 V24 M115 62 V94 M160 72 V94 M205 62 V94"
        stroke="#FAFAFA"
        strokeOpacity="0.22"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M250 28 Q 375 76, 510 56"
        stroke="#FAFAFA"
        strokeOpacity="0.16"
        strokeWidth="1.1"
        strokeDasharray="5 5"
      />
      <circle cx="515" cy="56" r="22" stroke="#FAFAFA" strokeOpacity="0.24" strokeWidth="1.4" />
      <circle cx="515" cy="56" r="11" stroke="#FAFAFA" strokeOpacity="0.18" strokeWidth="1.1" />
      <circle cx="385" cy="64" r="3.5" fill="var(--accent, #FF4D00)" fillOpacity="0.85" />
    </svg>
  );
});
