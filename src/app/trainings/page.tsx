import React from 'react';
import Link from 'next/link';
import { ArrowRight, CircuitBoard, Cpu, DraftingCompass, Plus, Zap } from 'lucide-react';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/metadata';
import { photos } from '@/lib/photos';
import { trainings, trainingsSection } from '@/data/site';

export const metadata = pageMetadata(
  trainingsSection.heading,
  trainings.map((t) => t.title).join(', '),
  '/trainings'
);

export default function TrainingsPage() {
  return (
    <>
      <PageHeader eyebrow={trainingsSection.eyebrow} title={trainingsSection.heading} image={photos.factory} />

      <section className="relative overflow-hidden py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(#E2E2DF_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,#000,transparent_50%)]"
        />
        <div className="container-page relative !max-w-[1000px] space-y-4">
          {trainings.map((training, idx) => {
            const Icon = [Zap, Cpu, CircuitBoard, DraftingCompass][idx % 4];
            return (
              <details
                key={training.id}
                id={training.id}
                open={idx === 0}
                className="disclosure group relative scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 open:border-brand-red/50 open:shadow-[0_24px_50px_-30px_rgba(184,16,5,0.5)] hover:border-brand-red/40"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-open:scale-x-100" />
                <summary className="px-6 py-6 md:px-8">
                  <span className="flex items-center gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red transition-colors duration-300 group-open:bg-brand-red group-open:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="block text-[12px] font-bold tracking-wider text-brand-red">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="text-[19px] font-bold md:text-[23px]">{training.title}</h2>
                    </span>
                  </span>
                  <Plus className="plus" />
                </summary>
                <div className="border-t border-line px-6 pb-8 pt-6 md:pl-[108px] md:pr-8">
                  <p className="mb-6 max-w-[760px] text-[15.5px] leading-[1.85]">{training.description}</p>
                  {training.topics.length > 0 && (
                    <ul className="mb-6 grid gap-2.5 sm:grid-cols-2">
                      {training.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-3 text-[14.5px] text-ink">
                          <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-brand-red" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link href={`/contact?subject=${encodeURIComponent(training.title)}`} className="btn-primary group/btn">
                    {training.title}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
