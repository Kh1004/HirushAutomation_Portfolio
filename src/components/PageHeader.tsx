import React from 'react';
import Image from 'next/image';
import type { ImageSource } from '@/data/site';

interface PageHeaderProps {
  title: string;
  image: ImageSource;
  eyebrow?: string;
  lead?: string;
}

/* inner-page header: same red gradient, circuit lines and accent bar as the home hero */
export default function PageHeader({ title, image, eyebrow, lead }: PageHeaderProps) {
  return (
    <header
      data-dark
      className="relative overflow-hidden bg-night"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 55% 80% at 90% 20%, rgba(184,16,5,0.85), transparent 70%), radial-gradient(ellipse 50% 70% at 5% 100%, rgba(184,16,5,0.4), transparent 70%), linear-gradient(120deg, #111315 0%, #1d0d0c 45%, #3d0a06 100%)',
      }}
    >
      {/* photo on the right, blended into the red */}
      <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
        <Image src={image} alt="" fill priority sizes="50vw" className="object-cover grayscale" />
        <span aria-hidden="true" className="absolute inset-0 bg-brand-red mix-blend-multiply opacity-60" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night via-night/60 to-transparent" />
      </div>

      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.14]">
        <defs>
          <pattern id="page-circuit" width="160" height="160" patternUnits="userSpaceOnUse">
            <path
              d="M0 40 H50 L70 60 H120 M160 100 H110 L90 120 H40 L20 140 H0 M80 0 V30 L100 50 V90 M60 160 V130 L40 110"
              fill="none"
              stroke="#fff"
              strokeWidth="1.2"
            />
            <circle cx="120" cy="60" r="3.5" fill="none" stroke="#fff" strokeWidth="1.2" />
            <circle cx="40" cy="120" r="3.5" fill="none" stroke="#fff" strokeWidth="1.2" />
            <circle cx="100" cy="90" r="3.5" fill="#fff" />
            <circle cx="50" cy="40" r="2.5" fill="#fff" />
          </pattern>
          <linearGradient id="page-fade" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="page-mask">
            <rect width="100%" height="100%" fill="url(#page-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#page-circuit)" mask="url(#page-mask)" />
      </svg>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-red via-brand-red-light to-transparent" />

      <div className="container-page relative flex min-h-[380px] flex-col justify-end pb-14 pt-36 md:min-h-[460px] md:pb-20">
        {eyebrow && (
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.14em] text-white/80">{eyebrow}</p>
        )}
        <span aria-hidden="true" className="mb-5 block h-1 w-14 bg-brand-red-light" />
        <h1 className="max-w-[760px] text-[38px] font-bold leading-[1.08] tracking-[-0.02em] !text-white md:text-[56px]">
          {title}
        </h1>
        {lead && <p className="mt-5 max-w-[620px] text-[16px] leading-[1.75] text-white/75">{lead}</p>}
      </div>
    </header>
  );
}
