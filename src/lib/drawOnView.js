import { useCallback } from 'react';
import { getDeviceProfile } from './deviceProfile';

let sharedObserver = null;

function getObserver() {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') {
    return sharedObserver;
  }

  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          sharedObserver?.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -8% 0px',
    }
  );

  return sharedObserver;
}

/**
 * Enables scroll-triggered ink draw-in animations on capable devices.
 */
export function enableSketchAnimations() {
  if (typeof document === 'undefined') return;
  const { prefersReducedMotion, isLowEnd } = getDeviceProfile();
  if (prefersReducedMotion || isLowEnd) return;
  document.documentElement.classList.add('sketch-anim');
}

/**
 * Returns a ref callback that adds `is-drawn` once when the element intersects the viewport.
 */
export function useDrawOnView() {
  return useCallback((node) => {
    if (!node) return;
    if (node.classList.contains('is-drawn')) return;

    const obs = getObserver();
    if (!obs) {
      node.classList.add('is-drawn');
      return;
    }

    obs.observe(node);
  }, []);
}
