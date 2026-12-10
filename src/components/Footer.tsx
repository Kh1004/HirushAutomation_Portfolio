import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { footer, hero, nav, offices, sectionVisibility, site } from '@/data/site';

const visibleNav = sectionVisibility.tools ? nav : nav.filter((item) => item.href !== '/#tools');

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-white">
      <span aria-hidden="true" className="h-2 w-2 bg-brand-red-light" />
      {children}
    </h2>
  );
}

export default function Footer() {
  return (
    <footer data-dark className="relative overflow-hidden border-t-4 border-brand-red bg-night text-white/70">
      {/* background design */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(184,16,5,0.35),transparent_45%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] [mask-image:linear-gradient(to_bottom_left,#000_15%,transparent_70%)]"
      >
        <defs>
          <pattern id="footer-circuit" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M0 40h24l10-10h22M56 30V12M40 80V56l10-10h30" fill="none" stroke="#fff" strokeWidth="1" />
            <circle cx="56" cy="10" r="3" fill="none" stroke="#fff" />
            <circle cx="24" cy="40" r="2.2" fill="#fff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#footer-circuit)" />
      </svg>

      <div className="container-page relative pt-16 md:pt-20">
        {/* brand + offices */}
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={site.logo}
                alt=""
                width={52}
                height={52}
                className="h-[52px] w-[52px] bg-white object-contain p-1"
              />
              <span className="text-[22px] font-bold text-white">{site.name}</span>
            </Link>
            <p className="mt-6 max-w-[380px] text-[14px] leading-[1.8] text-white/65">{hero.description}</p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-6 flex w-fit items-center gap-3 text-[14.5px] font-semibold text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center bg-brand-red text-white transition-colors group-hover:bg-white group-hover:text-brand-red">
                <Mail className="h-4 w-4" />
              </span>
              <span className="border-b border-transparent transition-colors group-hover:border-white">{site.email}</span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {offices.map((office) => (
              <address
                key={office.id}
                className="relative flex flex-col border border-white/10 bg-white/[0.03] p-6 not-italic transition-colors hover:border-brand-red/60"
              >
                <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-brand-red" />
                <div className="flex items-center gap-2 text-[16px] font-bold text-white">
                  <MapPin className="h-4 w-4 text-brand-red-light" />
                  {office.country}
                </div>
                <div className="mt-3 text-[13.5px] font-semibold text-white/85">{office.company}</div>
                <div className="mb-4 mt-1 text-[13.5px] leading-[1.75]">{office.addressLines.join(', ')}</div>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1.5 border-t border-white/10 pt-4">
                  {office.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 text-[13.5px] font-semibold text-white transition-colors hover:text-brand-red-light"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {phone}
                    </a>
                  ))}
                </div>
              </address>
            ))}
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-5">
          <div>
            <Heading>Links</Heading>
            <ul className="space-y-2.5">
              {[...visibleNav, { label: site.contactButtonLabel, href: '/contact' }].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[13.5px] transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <Heading>{col.title}</Heading>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <Link
                      href={col.href}
                      className="inline-block text-[13.5px] leading-snug transition-all duration-200 hover:translate-x-1 hover:text-white"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* large brand watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap text-center text-[11vw] font-extrabold leading-[0.8] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] lg:text-[124px]"
        >
          {site.name.split('').map((ch, i) => (
            <span key={i} className="footer-letter" style={{ animationDelay: `${i * 0.12}s` }}>
              {ch === ' ' ? '\u00a0' : ch}
            </span>
          ))}
        </div>
      </div>

      {/* bottom bar */}
      <div className="relative border-t border-white/10 bg-black/30">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 pb-20 text-[13px] sm:flex-row sm:pb-5">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <span aria-hidden="true" className="h-1 w-16 bg-brand-red" />
        </div>
      </div>
    </footer>
  );
}
