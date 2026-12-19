import { useEffect, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Types each word, pauses, deletes it, then moves to the next one, forever.
 * With "reduce motion" turned on it just shows the first word.
 */
export default function useTypewriter(words, { typeSpeed = 70, deleteSpeed = 40, pause = 1800 } = {}) {
  const [text, setText] = useState(() => (prefersReducedMotion() ? words[0] : ''));
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !words.length) return undefined;

    const word = words[index % words.length];
    let delay = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && text === word) delay = pause;
    else if (deleting && text === '') delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, index, deleting, words, typeSpeed, deleteSpeed, pause]);

  return text;
}
