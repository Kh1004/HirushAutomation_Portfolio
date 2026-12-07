import React from 'react';
import { footer, offices, site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-[#18181B] text-neutral-300 border-t-4 border-[#B81005]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="py-10 border-b border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[12.5px] font-semibold text-white tracking-wide mb-3">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a
                        href={col.href}
                        className="text-[13px] text-neutral-400 hover:text-white transition-colors duration-150"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright Strip */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-neutral-400">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>{offices.map((o) => o.country).join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
