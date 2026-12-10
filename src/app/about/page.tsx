import React from 'react';
import Image from 'next/image';
import { Eye, MapPin, Target } from 'lucide-react';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import { industryIcons } from '@/components/icons/industryIcons';
import { pageMetadata } from '@/lib/metadata';
import { photos } from '@/lib/photos';
import {
  about,
  hero,
  industries,
  industriesSection,
  mission,
  offices,
  vision,
} from '@/data/site';

export const metadata = pageMetadata(about.title, about.intro[0], '/about');

export default function AboutPage() {
  return (
    <>
      <PageHeader title={about.title} image={photos.factory} />

      {/* Intro */}
      <section className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span aria-hidden="true" className="mb-6 block h-1 w-14 bg-brand-red" />
          <p className="text-[22px] font-semibold leading-[1.5] text-ink md:text-[26px]">{hero.description}</p>
        </div>
        <div className="space-y-5 text-[16px] leading-[1.85] lg:col-span-7">
          {about.intro.map((paragraph, idx) => (
            <p key={idx} className={idx === 0 ? 'border-l-2 border-line pl-5' : 'pl-5'}>
              {paragraph}
            </p>
          ))}
          <ul className="grid gap-4 pt-4 sm:grid-cols-2">
            {offices.map((office) => (
              <li
                key={office.id}
                className="relative flex items-start gap-4 overflow-hidden rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand-red/50"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-brand-red" />
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[16px] font-bold text-ink">{office.country}</span>
                  <span className="block text-[14px]">{office.company}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Image */}
      <div className="container-page pb-16 md:pb-24">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_rgba(17,19,21,0.6)] md:aspect-[21/9]">
          <Image
            src={about.image}
            alt={about.imageAlt}
            fill
            sizes="(max-width: 1200px) 100vw, 1136px"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent" />
        </div>
      </div>

      {/* Capabilities: same red band as the home page */}
      <div data-dark className="relative overflow-hidden bg-gradient-to-r from-brand-red-dark via-brand-red to-[#6e0a04]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:32px_32px]"
        />
        <ol className="container-page relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {about.capabilities.map((step, idx) => (
            <li
              key={step}
              className="group relative flex items-end gap-4 border-white/15 py-8 transition-colors duration-300 hover:bg-white/[0.06] sm:px-6 md:py-11 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:[&:not(:last-child)]:border-r lg:first:pl-0"
            >
              <span className="text-[56px] font-extrabold leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)] transition-colors duration-300 group-hover:text-white md:text-[68px]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="pb-0.5 text-[16px] font-semibold leading-snug text-white md:text-[18px]">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Mission and vision */}
      <section className="bg-mist py-16 md:py-24">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { ...mission, Icon: Target },
            { ...vision, Icon: Eye },
          ].map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-night hover:bg-night md:p-10"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100" />
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red text-white">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h2 className="mb-4 text-[24px] font-bold transition-colors group-hover:!text-white">{title}</h2>
              <p className="text-[15.5px] leading-[1.8] transition-colors group-hover:text-white/70">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="container-page scroll-mt-20 py-16 md:py-24">
        <SectionHeading title={industriesSection.heading} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {industries.map((industry, idx) => (
            <article
              key={industry.id}
              id={industry.id}
              className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_24px_50px_-28px_rgba(184,16,5,0.55)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={industry.image}
                  alt={industry.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 380px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <span className="absolute right-0 top-0 rounded-bl-xl bg-night/80 px-3 py-1.5 text-[12px] font-bold tracking-wider text-white">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="relative flex flex-1 flex-col px-6 pb-7 pt-10">
                <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red p-3.5 text-white shadow-lg">
                  {industryIcons[industry.icon]}
                </span>
                <h3 className="text-[20px] font-bold">{industry.name}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7]">{industry.description}</p>
                <span aria-hidden="true" className="mt-auto pt-6">
                  <span className="block h-[3px] w-10 bg-brand-red transition-all duration-300 group-hover:w-20" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
