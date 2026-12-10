'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { projectGallery, projectReference } from '@/data/site';
import SectionHeading from '@/components/SectionHeading';

const total = projectGallery.length;
const pad = (n: number) => String(n).padStart(2, '0');

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  // a native modal dialog traps focus and closes on Escape
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const move = (step: number) =>
    setIndex((prev) => (prev === null ? null : (prev + step + total) % total));

  const current = index === null ? null : projectGallery[index];
  const arrow =
    'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-night/75 hover:bg-brand-red text-white flex items-center justify-center';

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeading title={projectReference.galleryTitle} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {projectGallery.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={item.label || `Open photo ${idx + 1}`}
            className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-mist"
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="(max-width: 768px) 50vw, 280px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-brand-red/0 transition-colors duration-300 group-hover:bg-brand-red/25" />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1);
          if (e.key === 'ArrowLeft') move(-1);
        }}
        aria-label={projectReference.galleryTitle}
        className="w-[min(960px,94vw)] overflow-hidden rounded-2xl bg-night p-0 text-white backdrop:bg-black/85"
      >
        {current && index !== null && (
          <>
            <div className="flex items-center justify-between px-5 py-3">
              <span className="font-mono text-[12px] text-white">
                {pad(index + 1)} / {pad(total)}
              </span>
              <button
                type="button"
                onClick={() => setIndex(null)}
                aria-label="Close gallery"
                className="w-9 h-9 border border-white/15 hover:bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-[16/9] bg-black">
              <Image src={current.image} alt={current.label} fill sizes="960px" className="object-cover" />
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={`${arrow} left-3`}>
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next photo" className={`${arrow} right-3`}>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
