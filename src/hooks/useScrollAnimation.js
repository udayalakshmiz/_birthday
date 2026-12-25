import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger hook for smooth section reveal animations.
 * Automatically cleans up triggers when the component unmounts and
 * gracefully skips motion if the user has reduced motion enabled.
 */
export function useScrollAnimation(containerRef, reducedMotion = false, options = {}) {
  const {
    selector = '[data-reveal]',
    y = 32,
    duration = 0.85,
    stagger = 0.1,
    start = 'top 86%',
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll(selector);
    if (!elements.length) return;

    if (reducedMotion) {
      gsap.set(elements, { opacity: 1, y: 0, scale: 1, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        elements,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: container,
            start,
            once: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [containerRef, reducedMotion, selector, y, duration, stagger, start]);
}

/**
 * Lightweight IntersectionObserver hook used to lazy-load Spline 3D scenes
 * ONLY when their section approaches the viewport.
 */
export function useInView(targetRef, rootMargin = '250px') {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = targetRef.current;
    if (!node || hasEntered) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [targetRef, rootMargin, hasEntered]);

  return hasEntered;
}
