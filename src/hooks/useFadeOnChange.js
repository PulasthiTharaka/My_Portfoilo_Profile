import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';

/** Returns a ref for an element that gently fades in again whenever `key` changes (not on first render). */
export default function useFadeOnChange(key) {
  const ref = useRef(null);
  const previous = useRef(key);

  useLayoutEffect(() => {
    if (previous.current === key) return;
    previous.current = key;
    if (prefersReducedMotion()) return;
    ref.current?.animate?.(
      [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  }, [key]);

  return ref;
}
