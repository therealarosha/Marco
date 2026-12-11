import React, { memo } from 'react';
import RichText from './RichText';
import { SketchDoodle } from './SketchArt';
import { useDrawOnView } from '../lib/drawOnView';

/**
 * Hand-drawn editorial section header with oversized background outline numeral,
 * circled eyebrow index, RichText heading, and margin doodle annotation.
 */
const SketchSectionHeader = memo(function SketchSectionHeader({
  eyebrow = '',
  title = '',
  subtitle = '',
  annotation = '',
  doodle = 'arrow-curve',
  className = '',
  titleClassName = 'text-2xl sm:text-3xl',
}) {
  const ellipseRef = useDrawOnView();
  const str = String(eyebrow || '').trim();
  const slashIdx = str.indexOf('/');
  const num = slashIdx !== -1 ? str.slice(0, slashIdx).trim() : '';
  const label = slashIdx !== -1 ? str.slice(slashIdx + 1).trim() : str;

  return (
    <div className={`relative ${className}`}>
      {num && (
        <span
          aria-hidden="true"
          className="hidden md:block absolute -top-10 -left-3 text-[120px] leading-none font-bold sketch-outline-num select-none pointer-events-none"
        >
          {num}
        </span>
      )}

      <div className="relative z-10 flex items-center gap-2.5 mb-2.5">
        {num && (
          <span className="relative inline-flex items-center justify-center w-[34px] h-[22px] text-[11px] font-mono font-semibold text-accent">
            <svg
              ref={ellipseRef}
              data-draw=""
              viewBox="0 0 34 22"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <path
                pathLength="100"
                d="M17 2 C26 1.5, 32 5.5, 32 11 C32 16.5, 25 20.5, 16 20 C7 19.5, 2 15.5, 2 11 C2 6, 9 2.5, 20 2.5"
                stroke="var(--accent, #FF4D00)"
                strokeWidth="1.4"
                strokeLinecap="round"
                className="sketch-draw"
              />
            </svg>
            <span className="relative">{num}</span>
          </span>
        )}
        {label && (
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
            {label}
          </span>
        )}
      </div>

      <h2 className={`relative z-10 ${titleClassName} font-bold text-white tracking-tight`}>
        <RichText text={title} />
      </h2>

      {subtitle && (
        <p className="relative z-10 mt-2.5 text-sm text-zinc-400 leading-relaxed max-w-xl">
          <RichText text={subtitle} />
        </p>
      )}

      {annotation && (
        <div className="hidden md:flex relative z-10 items-center gap-2 mt-3 select-none">
          <SketchDoodle kind={doodle} className="w-8 h-8 text-accent shrink-0" />
          <span className="text-[11px] font-mono italic text-zinc-400">
            {annotation}
          </span>
        </div>
      )}
    </div>
  );
});

export default SketchSectionHeader;
