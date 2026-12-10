import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { contactSection, hero, offices } from '@/data/site';
import { photos } from '@/lib/photos';

export default function CtaBand() {
  const phone = offices[0].phones[0];

  return (
    <section className="bg-white pb-16 pt-4 md:pb-24">
      <div className="container-page">
        <div className="relative grid overflow-hidden rounded-3xl bg-night shadow-[0_40px_80px_-40px_rgba(17,19,21,0.7)] lg:grid-cols-[1.15fr_1fr]">
          {/* circuit pattern */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] [mask-image:linear-gradient(to_right,#000,transparent_55%)]"
          >
            <defs>
              <pattern id="cta-circuit" width="72" height="72" patternUnits="userSpaceOnUse">
                <path d="M0 36h22l9-9h20M51 27V10M36 72V50l9-9h27" fill="none" stroke="#fff" strokeWidth="1" />
                <circle cx="51" cy="8" r="2.6" fill="none" stroke="#fff" />
                <circle cx="22" cy="36" r="2" fill="#fff" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-circuit)" />
          </svg>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(184,16,5,0.45),transparent_45%)]"
          />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-brand-red" />

          {/* text and actions */}
          <div className="relative px-7 py-12 md:px-12 md:py-16">
            <p className="mb-4 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-brand-red-light">
              <span aria-hidden="true" className="h-[2px] w-8 bg-brand-red-light" />
              {contactSection.eyebrow}
            </p>
            <h2 className="text-[34px] font-bold tracking-[-0.02em] !text-white md:text-[48px]">
              {contactSection.heading}
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={hero.secondaryCta.href}
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-brand-red px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-light"
              >
                {hero.secondaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/[0.04] py-2 pl-2 pr-6 text-[15px] font-semibold text-white transition-colors hover:border-brand-red-light hover:bg-white/[0.08]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-red text-white">
                  <Phone className="h-4 w-4" />
                </span>
                {phone}
              </a>
            </div>
          </div>

          {/* photo blended into the red */}
          <div className="relative hidden min-h-[300px] lg:block">
            <Image src={photos.controlRoom} alt="" fill sizes="520px" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night via-night/50 to-transparent" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-red/35 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
