import React, { useEffect, useRef } from 'react';

/**
 * Hand-drawn wavy ink line across the top edge that scales smoothly with scroll depth.
 */
export default function SketchScrollProgress() {
  const svgRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      rafRef.current = null;
      const el = svgRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[4px] z-50 pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1000 8"
        preserveAspectRatio="none"
        fill="none"
        className="w-full h-full block will-change-transform"
        style={{ transformOrigin: '0 50%', transform: 'scaleX(0)' }}
      >
        <path
          d="M0 4 Q 125 1, 250 4 T 500 4 T 750 4 T 1000 4"
          stroke="var(--accent, #FF4D00)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
