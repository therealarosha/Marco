import React, { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import { getDeviceProfile } from '../lib/deviceProfile';
import { SketchLogoMark, SketchWordmark } from './SketchArt';

const LottieBackground = lazy(() => import('./LottieBackground'));

const SKETCH_STEPS = [
  'INIT // INK.DRAFT',
  'SKETCH // M.EMBLEM',
  'ANCHOR // THE.BRIDGE',
  'READY // 100%',
];

const TELEMETRY_STEPS = [
  'INIT // VIBE.OS',
  'SYNC // WUSL.AS',
  'CALIBRATE // 24FPS',
  'READY // 100%',
];

export default function LoadingScreen({
  config,
  brandName = 'Marco',
  lottieConfig,
  onDone,
}) {
  const device = getDeviceProfile();
  const baseDuration = Math.max(700, Math.min(3500, Number(config?.durationMs) || 1450));
  const durationMs = device.prefersReducedMotion
    ? 350
    : device.isLowEnd
    ? Math.min(baseDuration, 900)
    : baseDuration;

  const style =
    device.isLowEnd && config?.style === 'lottie'
      ? 'sketch'
      : config?.style || 'sketch';
  const tagline = config?.tagline || 'VIBE CODING • CINEMA • APPLIED SCIENCE';
  const steps = style === 'sketch' ? SKETCH_STEPS : TELEMETRY_STEPS;

  const uid = useId().replace(/:/g, '');
  const hatchPatternId = `loader-hatch-${uid}`;
  const [exiting, setExiting] = useState(false);
  const rafRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const statusRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const sketchBoxRef = useRef(null);
  const sketchMStrokeRef = useRef(null);
  const sketchMFillRef = useRef(null);
  const sketchDotRef = useRef(null);
  const sketchDotOrbitRef = useRef(null);
  const sketchRuleRef = useRef(null);

  useEffect(() => {
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);

      // Update DOM directly to avoid 60 React re-renders/sec on mobile CPUs
      if (counterRef.current) {
        counterRef.current.textContent = String(pct).padStart(3, '0');
      }
      if (barRef.current) {
        barRef.current.style.width = `${pct}%`;
      }
      if (statusRef.current) {
        const idx = Math.min(
          steps.length - 1,
          Math.floor((pct / 100) * steps.length)
        );
        statusRef.current.textContent = steps[idx];
      }
      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `rotate(${pct * 3.6}deg)`;
      }
      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `rotate(-${pct * 2.2}deg)`;
      }
      if (sketchBoxRef.current) {
        const boxP = Math.min(1, eased / 0.55);
        sketchBoxRef.current.style.strokeDashoffset = String(((1 - boxP) * 100).toFixed(2));
      }
      if (sketchMStrokeRef.current) {
        const mStrokeP = Math.max(0, Math.min(1, (eased - 0.1) / 0.6));
        sketchMStrokeRef.current.style.strokeDashoffset = String(((1 - mStrokeP) * 100).toFixed(2));
      }
      if (sketchMFillRef.current) {
        const mFillP = Math.max(0, Math.min(1, (eased - 0.56) / 0.3));
        sketchMFillRef.current.style.fillOpacity = String(mFillP.toFixed(2));
      }
      if (sketchDotRef.current) {
        const dotP = Math.max(0, Math.min(1, (eased - 0.62) / 0.28));
        sketchDotRef.current.setAttribute('r', (8.2 * dotP).toFixed(2));
      }
      if (sketchDotOrbitRef.current) {
        const orbitP = Math.max(0, Math.min(1, (eased - 0.72) / 0.24));
        sketchDotOrbitRef.current.style.opacity = String(orbitP.toFixed(2));
      }
      if (sketchRuleRef.current) {
        sketchRuleRef.current.style.strokeDashoffset = String(((1 - eased) * 100).toFixed(2));
      }

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setExiting(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [durationMs, steps]);

  useEffect(() => {
    if (!exiting) return;
    const timer = setTimeout(() => {
      onDone?.();
    }, 520);
    return () => clearTimeout(timer);
  }, [exiting, onDone]);

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none"
      aria-label="Loading screen"
    >
      {/* Top & Bottom Cinema Shutter Curtains */}
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#09090b] bg-drafting-grid border-b border-white/[0.08] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          exiting ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#09090b] bg-drafting-grid border-t border-white/[0.08] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          exiting ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Foreground Telemetry / Aperture / Sketch / Lottie Layer */}
      <div
        className={`relative z-10 w-full h-full flex flex-col justify-between p-6 sm:p-10 transition-opacity duration-300 ${
          exiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span ref={statusRef}>{steps[0]}</span>
          </div>
          <span>{style === 'sketch' ? '24.00 FPS // INK' : '24.00 FPS // MONO'}</span>
        </div>

        <div className="my-auto flex flex-col items-center justify-center text-center relative">
          {style === 'sketch' && (
            <div className="mb-6 flex flex-col items-center">
              <svg
                viewBox="0 0 120 120"
                fill="none"
                className="w-40 h-40 sm:w-48 sm:h-48 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id={hatchPatternId}
                    width="5.2"
                    height="5.2"
                    patternTransform="rotate(42)"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="5.2" height="5.2" fill="#FAFAFA" fillOpacity="0.18" />
                    <line x1="0" y1="0" x2="0" y2="5.2" stroke="#FAFAFA" strokeOpacity="0.88" strokeWidth="1.4" />
                    <line x1="2.6" y1="0" x2="2.6" y2="5.2" stroke="#FAFAFA" strokeOpacity="0.45" strokeWidth="0.9" />
                    <line x1="0" y1="2.4" x2="5.2" y2="2.4" stroke="#FAFAFA" strokeOpacity="0.2" strokeWidth="0.6" />
                  </pattern>
                </defs>

                {/* Architectural Construction Guidelines & X Diagonals */}
                <g opacity="0.28">
                  <path
                    d="M4 20 H116 M4 100 H116 M20 4 V116 M100 4 V116 M22 22 L98 98 M98 22 L22 98"
                    stroke="#FAFAFA"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                  />
                  <circle cx="60" cy="60" r="46" stroke="#FAFAFA" strokeWidth="0.7" strokeDasharray="3 3" />
                </g>

                {/* Hand-Drawn Rounded Frame */}
                <path
                  ref={sketchBoxRef}
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  d="M36 20 C54 19.2, 68 20.6, 84 20 C94 20.2, 100 26, 100 36 C100.6 54, 99.4 68, 100 84 C99.8 94, 94 100, 84 100 C66 100.6, 52 99.4, 36 100 C26 99.8, 20 94, 20 84 C19.4 66, 20.6 52, 20 36 C20.2 26, 26 20.2, 36 20 Z"
                  fill="#09090b"
                  fillOpacity="0.88"
                  stroke="#FAFAFA"
                  strokeOpacity="0.74"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Pencil-Hatched Geometric M Fill Reveal + Crisp Outline Draw */}
                <path
                  ref={sketchMFillRef}
                  d="M34 83 V38 H44 L57 62 L70 38 H80 V83 H71 V54 L59.2 75.5 H54.8 L43 54 V83 Z"
                  fill={`url(#${hatchPatternId})`}
                  fillOpacity="0"
                />
                <path
                  ref={sketchMStrokeRef}
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  d="M34 83 V38 H44 L57 62 L70 38 H80 V83 H71 V54 L59.2 75.5 H54.8 L43 54 V83 Z"
                  stroke="#FAFAFA"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Signal Orange Tally Dot Stamp + Dashed Orbit */}
                <circle
                  ref={sketchDotRef}
                  cx="88"
                  cy="31"
                  r="0"
                  fill="var(--accent, #FF4D00)"
                />
                <circle
                  ref={sketchDotOrbitRef}
                  cx="88"
                  cy="31"
                  r="11.5"
                  stroke="var(--accent, #FF4D00)"
                  strokeWidth="1.2"
                  strokeDasharray="5 3"
                  style={{ opacity: 0 }}
                />
              </svg>

              <div className="mt-4 flex items-center gap-3">
                {brandName.trim().toLowerCase() === 'marco' ? (
                  <SketchWordmark className="h-7 sm:h-8 w-auto" />
                ) : (
                  <span className="font-bold text-2xl sm:text-3xl tracking-tight text-white">
                    {brandName}
                    <span className="text-accent">.</span>
                  </span>
                )}
                <span className="text-zinc-700 font-mono">/</span>
                <span className="font-mono text-lg sm:text-xl font-semibold tracking-tight text-zinc-300 tabular-nums">
                  <span ref={counterRef}>000</span>
                  <span className="text-accent">%</span>
                </span>
              </div>

              <svg
                viewBox="0 0 240 14"
                fill="none"
                className="mt-3 w-56 sm:w-72 h-3.5 overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M4 8 C64 6.5, 176 9.5, 236 7"
                  stroke="#FAFAFA"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  ref={sketchRuleRef}
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  d="M4 8 C64 6.2, 134 9.8, 192 6.8 C214 6.2, 226 7.4, 236 7"
                  stroke="var(--accent, #FF4D00)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}

          {style === 'lottie' && (
            <div className="w-44 h-44 sm:w-60 sm:h-60 mb-4">
              <Suspense fallback={null}>
                <LottieBackground
                  forceRun
                  config={{
                    enabled: true,
                    sourceType: config?.lottieUrl ? 'url' : 'preset',
                    preset: config?.lottiePreset || lottieConfig?.preset || 'orbital',
                    url: config?.lottieUrl || '',
                    opacity: 0.9,
                    speed: 1.4,
                    loop: true,
                    monochrome: false,
                  }}
                  className="w-full h-full"
                />
              </Suspense>
            </div>
          )}

          {style === 'shutter' && (
            <div className="relative w-32 h-32 sm:w-44 sm:h-44 mb-8 flex items-center justify-center">
              <div
                ref={outerRingRef}
                className="absolute inset-0 rounded-full border border-white/[0.14] border-t-accent will-change-transform"
              />
              <div
                ref={innerRingRef}
                className="absolute inset-4 rounded-full border border-dashed border-white/[0.15] will-change-transform"
              />
              <div className="w-2 h-2 rounded-full bg-accent" />
            </div>
          )}

          {style !== 'sketch' && (
            <>
              <div className="font-mono text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white tabular-nums">
                <span ref={counterRef}>000</span>
                <span className="text-accent">%</span>
              </div>

              <div className="mt-6 w-56 sm:w-72 h-[2px] bg-white/[0.08] overflow-hidden rounded-full">
                <div
                  ref={barRef}
                  className="h-full bg-accent"
                  style={{ width: '0%' }}
                />
              </div>
            </>
          )}

          <p className="mt-3 text-[11px] font-mono text-zinc-500 tracking-[0.22em] uppercase">
            {tagline}
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span className="inline-flex items-center gap-2 text-zinc-300 font-semibold">
            <SketchLogoMark className="w-4 h-4 shrink-0" />
            <span>
              {brandName}
              <span className="text-accent">.</span>
            </span>
          </span>

          <button
            type="button"
            onClick={() => setExiting(true)}
            className="sketch-chip px-2.5 py-1 text-zinc-400 hover:text-white"
          >
            Skip [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
