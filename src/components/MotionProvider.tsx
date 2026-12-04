'use client';

import React, { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
import { MotionConfig } from 'motion/react';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let rafId = 0;
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let cleanup = () => {};

    const init = async () => {
      if (cancelled || lenisRef.current) return;
      const { default: LenisCtor } = await import('lenis');
      if (cancelled || lenisRef.current) return;

      const lenis = new LenisCtor({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      const handleAnchorClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (!href) return;

        if (href === '#') {
          e.preventDefault();
          lenis.scrollTo(0, { duration: 1.0 });
          return;
        }

        const el = document.querySelector(href);
        if (el instanceof HTMLElement) {
          e.preventDefault();
          lenis.scrollTo(el, { offset: -20, duration: 1.05 });
        }
      };

      const handleScrollTopEvent = () => {
        lenis.scrollTo(0, { duration: 1.05 });
      };

      document.addEventListener('click', handleAnchorClick);
      window.addEventListener('hirush:scroll-top', handleScrollTopEvent);

      cleanup = () => {
        cancelAnimationFrame(rafId);
        document.removeEventListener('click', handleAnchorClick);
        window.removeEventListener('hirush:scroll-top', handleScrollTopEvent);
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    const removeInteractionListeners = () => {
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('wheel', onFirstInteraction);
      window.removeEventListener('keydown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
    };

    const onFirstInteraction = () => {
      removeInteractionListeners();
      void init();
    };

    window.addEventListener('pointerdown', onFirstInteraction, { passive: true });
    window.addEventListener('wheel', onFirstInteraction, { passive: true });
    window.addEventListener('keydown', onFirstInteraction);
    window.addEventListener('touchstart', onFirstInteraction, { passive: true });

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => void init(), { timeout: 2000 });
    }
    timeoutId = window.setTimeout(() => void init(), 2000);

    return () => {
      cancelled = true;
      removeInteractionListeners();
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
