'use client';

import React, { useEffect, useState } from 'react';

const MIN_VISIBLE_MS = 900;

/*
 * First-visit loader. The overlay is server-rendered so it covers the page from the
 * first paint; the page itself renders underneath. It fades out once the window has
 * loaded (and a CSS fallback hides it even if JavaScript never runs).
 */
export default function PageLoader({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<'show' | 'hide' | 'gone'>('show');

  useEffect(() => {
    const start = performance.now();
    let hideTimer: number | undefined;
    let goneTimer: number | undefined;

    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - start));
      hideTimer = window.setTimeout(() => {
        setState('hide');
        goneTimer = window.setTimeout(() => setState('gone'), 600);
      }, wait);
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });

    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(hideTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (state === 'gone') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`page-loader fixed inset-0 z-[100] transition-opacity duration-500 ${
        state === 'hide' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {children}
    </div>
  );
}
