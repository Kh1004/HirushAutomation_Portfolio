'use client';

import React, { useRef } from 'react';

/* Tilts its children slightly toward the pointer (desktop only, no effect on touch). */
export default function HeroParallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div onPointerMove={move} onPointerLeave={reset} className="py-4">
      <div ref={ref} className="transition-transform duration-200 ease-out will-change-transform">
        {children}
      </div>
    </div>
  );
}
