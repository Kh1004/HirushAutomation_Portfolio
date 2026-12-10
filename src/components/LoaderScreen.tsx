import React from 'react';
import Image from 'next/image';
import { site } from '@/data/site';

/* full-screen loader: the square logo with a red outline tracing around it */
export default function LoaderScreen() {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center bg-night"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 55% 60% at 85% 15%, rgba(184,16,5,0.55), transparent 70%), radial-gradient(ellipse 50% 60% at 10% 95%, rgba(184,16,5,0.35), transparent 70%), linear-gradient(120deg, #111315 0%, #1d0d0c 50%, #3d0a06 100%)',
      }}
    >
      <div className="relative h-[120px] w-[120px]">
        {/* square outline: faint track plus an animated red stroke running around it */}
        <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
          <rect x="2" y="2" width="116" height="116" rx="14" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <rect
            x="2"
            y="2"
            width="116"
            height="116"
            rx="14"
            fill="none"
            stroke="#D61003"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            className="loader-outline"
          />
        </svg>
        <div className="absolute inset-[14px] flex items-center justify-center rounded-lg bg-white p-2 shadow-[0_10px_40px_-10px_rgba(214,16,3,0.6)]">
          <Image src={site.logo} alt="" width={80} height={80} priority unoptimized className="h-full w-full object-contain" />
        </div>
      </div>

      <div aria-hidden="true" className="mt-9 h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
        <span className="loader-bar block h-full w-1/3 rounded-full bg-brand-red-light" />
      </div>
      <span className="sr-only">Loading {site.name}</span>
    </div>
  );
}
