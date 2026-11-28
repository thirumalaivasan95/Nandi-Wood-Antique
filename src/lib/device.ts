/** True on phones/tablets (touch, no hover) or when the user prefers reduced motion – heavy effects are skipped there. */
export const LITE =
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: none), (pointer: coarse), (max-width: 820px), (prefers-reduced-motion: reduce)').matches

if (LITE && typeof document !== 'undefined') document.documentElement.classList.add('lite')
