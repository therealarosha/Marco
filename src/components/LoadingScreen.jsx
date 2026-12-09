import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { getDeviceProfile } from '../lib/deviceProfile';
import { SketchLogoMark } from './SketchArt';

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
        sketchDotRef.current.setAttribute('r', (9.5 * dotP).toFixed(2));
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
                className="w-36 h-36 sm:w-44 sm:h-44 overflow-visible"
                aria-hidden="true"
              >
                {/* Faint Architectural Drafting Crosshairs */}
                <path
                  d="M6 26 H18 M102 26 H114 M6 94 H18 M102 94 H114 M26 6 V18 M94 6 V18 M26 102 V114 M94 102 V114"
                  stroke="#FAFAFA"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {/* Faint Horizon Guide */}
                <path
                  d="M2 60 H14 M106 60 H118"
                  stroke="var(--accent, #FF4D00)"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                />
                {/* Hand-Drawn Rounded Frame */}
                <path
                  ref={sketchBoxRef}
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  d="M28 14 C50 13, 72 14.6, 92 14 C101 14.2, 106 19, 106 28 C106.8 50, 105.4 72, 106 92 C105.8 101, 101 106, 92 106 C70 106.8, 48 105.4, 28 106 C19 105.8, 14 101, 14 92 C13.2 70, 14.6 48, 14 28 C14.2 19, 19 14.2, 28 14 Z"
                  fill="#09090b"
                  fillOpacity="0.85"
                  stroke="#FAFAFA"
                  strokeOpacity="0.6"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Sketched Geometric M Outline + Reveal Fill */}
                <path
                  ref={sketchMFillRef}
                  d="M36 82 L36.5 37 L46 37.3 L60 62 L74 37 L83.5 37.3 L84 82 L74.5 82 L74.2 54 L61.8 77.5 L58.2 77.5 L45.8 54 L45.5 82 Z"
                  fill="#FAFAFA"
                  fillOpacity="0"
                />
                <path
                  ref={sketchMStrokeRef}
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  d="M36 82 L36.5 37 L46 37.3 L60 62 L74 37 L83.5 37.3 L84 82 L74.5 82 L74.2 54 L61.8 77.5 L58.2 77.5 L45.8 54 L45.5 82 Z"
                  stroke="#FAFAFA"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Signal Orange Tally Dot Stamp */}
                <circle
                  ref={sketchDotRef}
                  cx="87"
                  cy="33"
                  r="0"
                  fill="var(--accent, #FF4D00)"
                />
                <circle
                  ref={sketchDotOrbitRef}
                  cx="87"
                  cy="33"
                  r="12"
                  stroke="var(--accent, #FF4D00)"
                  strokeWidth="1.2"
                  strokeDasharray="5 4"
                  style={{ opacity: 0 }}
                />
              </svg>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-bold text-2xl sm:text-3xl tracking-tight text-white">
                  {brandName}
                  <span className="text-accent">.</span>
                </span>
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
