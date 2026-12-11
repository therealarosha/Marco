import React, { memo, useId } from 'react';
import { useDrawOnView } from '../lib/drawOnView';

const M_LOGO_PATH =
  'M27 71 V32 H36 L47.5 53.5 L59 32 H68 V71 H59.8 V46 L49.4 64.5 H45.6 L35.2 46 V71 Z';

const MARCO_WORDMARK_PATH =
  'M0 72 V28 H9.5 L19 51.5 L28.5 28 H38 V72 H29.5 V43.5 L20.8 63.5 H17.2 L8.5 43.5 V72 Z ' +
  'M45 72 L58.8 28 H68.2 L82 72 H73.1 L69.8 62 H57.2 L53.9 72 Z M59.4 54.5 H67.6 L63.5 41.4 Z ' +
  'M88 72 V28 H108.5 C117.8 28 122.5 33.2 122.5 41 C122.5 47.5 118.4 51.8 112.2 53.2 L123.8 72 H113.8 L103 54 H96.5 V72 Z ' +
  'M96.5 35.8 V46.8 H107.2 C111.5 46.8 114 44.6 114 41.3 C114 38 111.5 35.8 107.2 35.8 Z ' +
  'M164.8 39.2 C161.2 35.8 156.5 34.4 151.6 34.4 C143.4 34.4 137.4 40.8 137.4 50 C137.4 59.2 143.4 65.6 151.6 65.6 C156.5 65.6 161.2 64.2 164.8 60.8 L169.8 66.2 C165.1 70.6 158.6 72.8 151.4 72.8 C138.2 72.8 128.6 63.4 128.6 50 C128.6 36.6 138.2 27.2 151.4 27.2 C158.6 27.2 165.1 29.4 169.8 33.8 Z ' +
  'M196 27.2 C208.1 27.2 217.5 37.2 217.5 50 C217.5 62.8 208.1 72.8 196 72.8 C183.9 72.8 174.5 62.8 174.5 50 C174.5 37.2 183.9 27.2 196 27.2 Z ' +
  'M196 35 C188.6 35 183.2 41.4 183.2 50 C183.2 58.6 188.6 65 196 65 C203.4 65 208.8 58.6 208.8 50 C208.8 41.4 203.4 35 196 35 Z';

/**
 * Hand-drawn chalk & pencil-hatched version of the MARCO title-bar emblem (M. + Signal Orange tally dot),
 * complete with architectural drafting guidelines matching the Brand Identity Sheet.
 */
export const SketchLogoMark = memo(function SketchLogoMark({ className = 'w-7 h-7' }) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `m-hatch-${uid}`;
  const dotHatchId = `m-dot-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={hatchId}
          width="4.8"
          height="4.8"
          patternTransform="rotate(42)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="4.8" height="4.8" fill="#FAFAFA" fillOpacity="0.16" />
          <line x1="0" y1="0" x2="0" y2="4.8" stroke="#FAFAFA" strokeOpacity="0.82" strokeWidth="1.3" />
          <line x1="2.4" y1="0" x2="2.4" y2="4.8" stroke="#FAFAFA" strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="0" y1="2.2" x2="4.8" y2="2.2" stroke="#FAFAFA" strokeOpacity="0.22" strokeWidth="0.6" />
        </pattern>
        <pattern
          id={dotHatchId}
          width="4"
          height="4"
          patternTransform="rotate(38)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="4" height="4" fill="var(--accent, #FF4D00)" fillOpacity="0.84" />
          <line x1="0" y1="0" x2="0" y2="4" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Architectural construction guides extending beyond the frame */}
      <g opacity="0.26">
        <path
          d="M2 12 H98 M2 88 H98 M12 2 V98 M88 2 V98 M14 14 L86 86 M86 14 L14 86"
          stroke="#FAFAFA"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="41" stroke="#FAFAFA" strokeWidth="0.65" strokeDasharray="3 3" />
      </g>

      {/* Double-pass hand-sketched rounded container */}
      <path
        d="M28 12 C46 11.4, 60 12.6, 72 12 C82 12.2, 88 18, 88 28 C88.6 46, 87.4 60, 88 72 C87.8 82, 82 88, 72 88 C54 88.6, 40 87.4, 28 88 C18 87.8, 12 82, 12 72 C11.4 54, 12.6 40, 12 28 C12.2 18, 18 12.2, 28 12 Z"
        fill="#09090B"
        stroke="#FAFAFA"
        strokeOpacity="0.72"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29 11.5 C46 12.4, 62 11.2, 73 12.2 C83 12.5, 87.5 18, 88.4 29 C87.6 48, 88.6 62, 87.5 73 C87.2 82.5, 81.5 87.5, 71 88.4 C53 87.6, 39 88.5, 27 87.6 C17.5 87.2, 12.4 81.5, 11.6 71 C12.4 53, 11.5 39, 12.4 27 C12.8 17.5, 18.5 12.2, 29 11.5 Z"
        stroke="#FAFAFA"
        strokeOpacity="0.34"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Pencil-hatched M monogram with fine-liner contour */}
      <path
        d={M_LOGO_PATH}
        fill={`url(#${hatchId})`}
        stroke="#FAFAFA"
        strokeOpacity="0.94"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Hand-drawn Signal Orange tally dot + dashed orbit */}
      <circle
        cx="77"
        cy="23"
        r="7.2"
        fill={`url(#${dotHatchId})`}
        stroke="var(--accent, #FF4D00)"
        strokeWidth="1.4"
      />
      <circle
        cx="77"
        cy="23"
        r="10"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.45"
        strokeWidth="1.05"
        strokeDasharray="5 3"
      />
    </svg>
  );
});

/**
 * Hand-drawn pencil-hatched MARCO. wordmark lockup matching the Brand Identity Sheet.
 */
export const SketchWordmark = memo(function SketchWordmark({ className = 'h-6 w-auto' }) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `wm-hatch-${uid}`;

  return (
    <svg
      viewBox="-8 16 254 78"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={hatchId}
          width="5.2"
          height="5.2"
          patternTransform="rotate(42)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="5.2" height="5.2" fill="#FAFAFA" fillOpacity="0.18" />
          <line x1="0" y1="0" x2="0" y2="5.2" stroke="#FAFAFA" strokeOpacity="0.88" strokeWidth="1.4" />
          <line x1="2.6" y1="0" x2="2.6" y2="5.2" stroke="#FAFAFA" strokeOpacity="0.48" strokeWidth="0.9" />
          <line x1="0" y1="2.5" x2="5.2" y2="2.5" stroke="#FAFAFA" strokeOpacity="0.22" strokeWidth="0.65" />
        </pattern>
      </defs>

      {/* Cap-height, center, and baseline architectural ruler lines */}
      <g opacity="0.25">
        <path
          d="M-8 27.5 H244 M-8 50 H244 M-8 72.5 H244 M0 19 V79 M217.5 19 V79"
          stroke="#FAFAFA"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      </g>

      {/* True-outlined & pencil-hatched MARCO letterforms */}
      <path
        d={MARCO_WORDMARK_PATH}
        fillRule="evenodd"
        clipRule="evenodd"
        fill={`url(#${hatchId})`}
        stroke="#FAFAFA"
        strokeOpacity="0.95"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d={MARCO_WORDMARK_PATH}
        transform="translate(0.6 -0.5)"
        stroke="#FAFAFA"
        strokeOpacity="0.38"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />

      {/* Signal Orange hand-drawn period & underline brush stroke */}
      <circle
        cx="229.5"
        cy="67"
        r="5.5"
        fill="var(--accent, #FF4D00)"
        fillOpacity="0.9"
        stroke="var(--accent, #FF4D00)"
        strokeWidth="1.2"
      />
      <circle
        cx="229.5"
        cy="67"
        r="7.8"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="4 3"
      />
      <path
        d="M0 85.2 Q 70 81.2, 138 85 T 236 83.2"
        stroke="var(--accent, #FF4D00)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M16 88.8 Q 95 86.2, 206 87.6"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.42"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Hand-drawn Signal Orange underline stroke for highlighted phrases and active tabs.
 */
export const SketchUnderline = memo(function SketchUnderline({ className = '' }) {
  const drawRef = useDrawOnView();
  return (
    <svg
      ref={drawRef}
      data-draw=""
      viewBox="0 0 220 12"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="100"
        d="M2 8.5 Q 55 3.5, 110 7.2 T 218 5.2"
        stroke="var(--accent, #FF4D00)"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="sketch-draw"
      />
      <path
        pathLength="100"
        d="M12 10.5 Q 85 7.5, 165 9.2"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="sketch-draw"
      />
    </svg>
  );
});

/**
 * Architectural hand-ruled hairline divider between sections.
 */
export const SketchDivider = memo(function SketchDivider({ label = '' }) {
  const leftRef = useDrawOnView();
  const rightRef = useDrawOnView();
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-2 flex items-center gap-4 select-none" aria-hidden="true">
      <svg ref={leftRef} data-draw="" viewBox="0 0 400 8" preserveAspectRatio="none" className="h-2 flex-1 opacity-30">
        <path
          pathLength="100"
          d="M0 4.5 Q 100 2.5, 200 4.2 T 400 3.8"
          fill="none"
          stroke="#FAFAFA"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="sketch-draw"
        />
      </svg>
      {label ? (
        <span className="text-[10px] font-mono text-zinc-400 tracking-widest uppercase shrink-0">
          {label}
        </span>
      ) : (
        <span className="w-1.5 h-1.5 rounded-full bg-accent/80 shrink-0" />
      )}
      <svg ref={rightRef} data-draw="" viewBox="0 0 400 8" preserveAspectRatio="none" className="h-2 flex-1 opacity-30">
        <path
          pathLength="100"
          d="M0 3.8 Q 100 5.5, 200 3.9 T 400 4.4"
          fill="none"
          stroke="#FAFAFA"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="sketch-draw"
        />
      </svg>
    </div>
  );
});

/**
 * Hand-drawn discipline glyphs matching the 4 bottom icons on the MARCO Brand Sheet
 * (Software </>, Cinema Viewfinder, Applied Science Atom, Bridge).
 */
export const SketchDisciplineGlyph = memo(function SketchDisciplineGlyph({
  kind = 'code',
  className = 'w-5 h-5',
}) {
  switch (kind) {
    case 'creative':
    case 'lens':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 11 V6 H10 M26 6 H32 V11 M4 25 V30 H10 M26 30 H32 V25"
            stroke="#FAFAFA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M18 13 V23 M13 18 H23" stroke="#FAFAFA" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="27" cy="11" r="2.2" fill="var(--accent, #FF4D00)" />
        </svg>
      );
    case 'leadership':
    case 'atom':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(-32 18 18)" stroke="#FAFAFA" strokeOpacity="0.7" strokeWidth="1.3" />
          <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(32 18 18)" stroke="#FAFAFA" strokeOpacity="0.7" strokeWidth="1.3" />
          <ellipse cx="18" cy="18" rx="13" ry="5.5" stroke="#FAFAFA" strokeOpacity="0.35" strokeWidth="1.1" strokeDasharray="3 2" />
          <circle cx="18" cy="18" r="2.6" fill="var(--accent, #FF4D00)" />
        </svg>
      );
    case 'tech':
    case 'code':
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M12 12 L5 18 L12 24" stroke="#FAFAFA" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 12 L31 18 L24 24" stroke="#FAFAFA" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 9 L15.5 27" stroke="var(--accent, #FF4D00)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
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
  const drawRef = useDrawOnView();
  return (
    <svg ref={drawRef} data-draw="" viewBox="0 0 600 120" fill="none" className={className} aria-hidden="true">
      <path
        pathLength="100"
        d="M20 96 Q 150 92, 300 95 T 580 94"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.7"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="sketch-draw"
      />
      <path
        pathLength="100"
        d="M70 95 V24 M70 28 Q 160 74, 250 28 M250 94 V24 M115 62 V94 M160 72 V94 M205 62 V94"
        stroke="#FAFAFA"
        strokeOpacity="0.28"
        strokeWidth="1.35"
        strokeLinecap="round"
        className="sketch-draw"
      />
      <path
        d="M250 28 Q 375 76, 510 56"
        stroke="#FAFAFA"
        strokeOpacity="0.18"
        strokeWidth="1.15"
        strokeDasharray="5 5"
        className="sketch-fade"
      />
      <circle cx="515" cy="56" r="22" stroke="#FAFAFA" strokeOpacity="0.28" strokeWidth="1.4" className="sketch-fade" />
      <circle cx="515" cy="56" r="11" stroke="#FAFAFA" strokeOpacity="0.2" strokeWidth="1.1" className="sketch-fade" />
      <circle cx="385" cy="64" r="3.5" fill="var(--accent, #FF4D00)" fillOpacity="0.9" className="sketch-fade" />
    </svg>
  );
});

/**
 * Hand-drawn drafting & notebook margin doodles that ink in on scroll.
 */
export const SketchDoodle = memo(function SketchDoodle({
  kind = 'arrow-curve',
  className = 'w-8 h-8 text-accent',
}) {
  const drawRef = useDrawOnView();

  const renderPaths = () => {
    switch (kind) {
      case 'arrow-down':
        return (
          <path
            pathLength="100"
            d="M32 8 C26 22, 38 34, 31 52 M22 43 L31 54 L41 44"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sketch-draw"
          />
        );
      case 'sparkle':
        return (
          <path
            pathLength="100"
            d="M32 10 V54 M10 32 H54 M17 17 L47 47 M47 17 L17 47 M32 6 L32 8 M32 56 L32 58"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="sketch-draw"
          />
        );
      case 'scribble-circle':
        return (
          <>
            <path
              pathLength="100"
              d="M32 11 C49 11, 56 22, 54 34 C52 46, 41 53, 28 52 C14 51, 9 40, 11 28 C13 16, 23 11, 36 13"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="sketch-draw"
            />
            <path
              pathLength="100"
              d="M26 14 C44 12, 54 20, 52 33 C50 45, 38 51, 25 49 C15 47, 12 36, 15 24"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="sketch-draw"
            />
          </>
        );
      case 'star':
        return (
          <path
            pathLength="100"
            d="M32 11 L37.5 24.5 L52 25.5 L40.5 34.8 L44.5 49 L32 40.5 L19.5 49 L23.5 34.8 L12 25.5 L26.5 24.5 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sketch-draw"
          />
        );
      case 'loop':
        return (
          <path
            pathLength="100"
            d="M8 40 C19 41, 27 21, 22 18 C17 15, 14 35, 29 37 C41 39, 47 21, 42 18 C37 15, 35 36, 56 34"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="sketch-draw"
          />
        );
      case 'arrow-curve':
      default:
        return (
          <path
            pathLength="100"
            d="M10 42 C18 22, 36 18, 52 26 M43 18 L54 27 L42 33"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sketch-draw"
          />
        );
    }
  };

  return (
    <svg
      ref={drawRef}
      data-draw=""
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {renderPaths()}
    </svg>
  );
});

/**
 * Translucent masking-tape corner strip for pinned photography and sketch frames.
 */
export const SketchTape = memo(function SketchTape({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute w-14 h-4 bg-[#FAFAFA]/10 border border-dashed border-white/25 rounded-[2px] pointer-events-none ${className}`}
    />
  );
});

/**
 * Hand-drawn cinema camera viewfinder frame overlay for FilmStripGallery.
 */
export const SketchViewfinderFrame = memo(function SketchViewfinderFrame() {
  return (
    <svg
      viewBox="0 0 640 360"
      preserveAspectRatio="none"
      fill="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Sketched corner brackets */}
      <path
        d="M22 46 L23 22 L48 23 M592 22 L618 23 L617 48 M22 314 L23 338 L48 337 M592 338 L618 337 L617 312"
        stroke="#FAFAFA"
        strokeOpacity="0.35"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Faint rule-of-thirds & optical center circle */}
      <circle
        cx="320"
        cy="180"
        r="52"
        stroke="#FAFAFA"
        strokeOpacity="0.14"
        strokeWidth="1.1"
        strokeDasharray="6 5"
      />
      <path
        d="M320 158 V202 M298 180 H342"
        stroke="var(--accent, #FF4D00)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
});
