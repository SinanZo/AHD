import { useCallback, useEffect, useRef, useState } from 'react';

export default function useCarousel(total: number, interval = 5000) {
  const [index, setIndex] = useState(0);
  const timer = useRef<number | null>(null);
  const hovering = useRef(false);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const next = useCallback(() => setIndex(i => total > 0 ? (i + 1) % total : 0), [total]);
  const prev = () => setIndex(i => (i - 1 + total) % total);
  const go = (i: number) => setIndex((i + total) % total);

  const stop = useCallback(() => { if (timer.current !== null) { clearInterval(timer.current); timer.current = null; } }, []);
  const start = useCallback(() => {
    if (reduced || hovering.current || total <= 1) return;
    stop(); timer.current = window.setInterval(next, interval);
  }, [reduced, total, interval, next, stop]);

  useEffect(() => {
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => { stop(); document.removeEventListener('visibilitychange', onVis); };
  }, [start, stop]);

  const bindHover = {
    onMouseEnter: () => { hovering.current = true; stop(); },
    onMouseLeave: () => { hovering.current = false; start(); },
  };

  return { index, next, prev, go, bindHover };
}
