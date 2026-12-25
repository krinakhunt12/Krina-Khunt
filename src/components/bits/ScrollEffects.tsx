'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** What fades up as it comes into view. Project tours are left alone: they have their own motion. */
const TARGETS = 'main h2, main h2 + p, main .panel, main ol > li, main .article > *, footer > *';

const RISE: Keyframe[] = [
  { opacity: 0, transform: 'perspective(1000px) translateY(56px) rotateX(12deg)', filter: 'blur(6px)' },
  { opacity: 1, transform: 'none', filter: 'none' },
];

/** Site-wide scroll reveal and a reading progress line. */
export default function ScrollEffects() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current!.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    progress();
    window.addEventListener('scroll', progress, { passive: true });
    window.addEventListener('resize', progress);
    return () => { window.removeEventListener('scroll', progress); window.removeEventListener('resize', progress); };
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Animations, not attributes or styles: parts of the page may still be hydrating, and React compares those.
    const waiting = new Map<Element, Animation>();
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        const animation = entry.isIntersecting && waiting.get(entry.target);
        if (!animation) continue;
        animation.effect?.updateTiming({ delay: order++ * 90 });
        animation.play();
        // Cancel once finished so the element's own hover transforms work again.
        animation.onfinish = () => animation.cancel();
        waiting.delete(entry.target);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });

    const arm = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach(element => {
        if (seen.has(element) || element.closest('.tour')) return;
        seen.add(element);
        // Only hide what is still below the screen, so nothing visible blinks.
        if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        const animation = element.animate(RISE, { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
        animation.pause();
        waiting.set(element, animation);
        observer.observe(element);
      });
    };
    arm();
    // Filters and tabs add content later.
    const changes = new MutationObserver(arm);
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      changes.disconnect();
      waiting.forEach(animation => animation.cancel());
    };
  }, [pathname]);

  return <div ref={bar} className="progress-line" aria-hidden="true" />;
}
