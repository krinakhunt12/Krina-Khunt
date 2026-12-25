import { useEffect, useRef, type RefObject } from 'react';

/** Calls `frame(seconds, reducedMotion)` every frame while the element is on screen. */
export function useAnimationLoop(ref: RefObject<HTMLElement | null>, frame: (dt: number, still: boolean) => void) {
  const callback = useRef(frame);
  useEffect(() => { callback.current = frame; });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id = 0;
    let last = 0;
    const tick = (now: number) => {
      if (!ref.current) return; // unmounting
      callback.current(last ? Math.min((now - last) / 1000, 0.05) : 0, still);
      last = now;
      id = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      last = 0;
      if (entry.isIntersecting) id = requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(id); };
  }, [ref]);
}
