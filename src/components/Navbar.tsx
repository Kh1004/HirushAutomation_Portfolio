'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { nav, offices, sectionVisibility, site } from '@/data/site';

const visibleNav = sectionVisibility.tools ? nav : nav.filter((item) => item.href !== '/#tools');

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <>
      {/* zero-height sticky wrapper: the white bar floats over the top of the page content */}
      <div className="sticky top-0 z-50 h-0">
        <header className="absolute inset-x-0 top-3 md:top-4 px-3 sm:px-5">
          <div className={`mx-auto max-w-[1200px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] overflow-hidden ${mobileOpen ? 'rounded-[28px]' : 'rounded-full'}`}>
            <div className="h-[68px] pl-5 pr-3 sm:pl-7 sm:pr-3 flex items-center justify-between gap-6">
              <Link href="/" onClick={close} className="flex items-center gap-3 shrink-0">
                <Image src={site.logo} alt="" width={48} height={48} className="h-11 w-11 object-contain rounded-full" priority />
                <span className="text-[19px] font-bold tracking-[-0.01em] text-ink">{site.name}</span>
              </Link>

              <div className="flex items-stretch self-stretch gap-8">
                <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
                  {visibleNav.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                          isActive ? 'bg-brand-red/10 text-brand-red' : 'text-ink hover:bg-mist hover:text-brand-red'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="flex items-center gap-3">
                  <Link href="/contact" onClick={close} className="btn-primary !rounded-full !py-3 !px-7 hidden sm:inline-flex">
                    {site.contactButtonLabel}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-nav"
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-full border border-line text-ink"
                  >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {mobileOpen && (
              <nav id="mobile-nav" aria-label="Mobile navigation" className="lg:hidden border-t border-line bg-white">
                <div className="px-4 sm:px-6 py-2 flex flex-col">
                  {visibleNav.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={close}
                      className={`py-3.5 border-b border-line text-[16px] font-medium ${
                        pathname === item.href ? 'text-brand-red' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link href="/contact" onClick={close} className="btn-primary !rounded-full my-4">
                    {site.contactButtonLabel}
                  </Link>
                </div>
              </nav>
            )}
          </div>
        </header>
      </div>
    </>
  );
}
