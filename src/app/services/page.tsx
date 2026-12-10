import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Plus } from 'lucide-react';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/metadata';
import { photos } from '@/lib/photos';
import { services, servicesSection } from '@/data/site';

export const metadata = pageMetadata(
  servicesSection.eyebrow,
  services.map((s) => s.title).join(', '),
  '/services'
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow={servicesSection.eyebrow}
        title={servicesSection.heading}
        image={photos.controlRoom}
      />

      <nav aria-label={servicesSection.eyebrow} className="border-b border-line bg-white">
        <ul className="container-page flex gap-2 overflow-x-auto py-3">
          {services.map((service, idx) => (
            <li key={service.id}>
              <a
                href={`#${service.id}`}
                className="group flex items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <span className="text-[12px] font-bold text-brand-red transition-colors group-hover:text-white/80">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, idx) => (
        <section key={service.id} id={service.id} className={`scroll-mt-20 ${idx % 2 ? 'bg-mist' : 'bg-white'}`}>
          <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
            <div className={`relative pb-6 pl-6 sm:pb-8 sm:pl-8 ${idx % 2 ? 'lg:order-2' : ''}`}>
              <div aria-hidden="true" className="absolute bottom-0 left-0 h-[70%] w-[60%] rounded-2xl bg-brand-red" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(20,20,24,0.45)]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <span className="absolute left-0 top-0 rounded-br-xl bg-white px-4 py-2 text-[14px] font-bold text-brand-red">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
            <div>
              <span aria-hidden="true" className="mb-5 block h-1 w-14 bg-brand-red" />
              <h2 className="h-section mb-6">{service.title}</h2>
              <details className="disclosure mb-7 border-y border-line py-4">
                <summary>
                  <span>{service.shortDescription}</span>
                  <Plus className="plus" />
                </summary>
                <p className="pt-4 text-[15px] leading-[1.8]">{service.description}</p>
              </details>
              <ul className="mb-9 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3 text-[14px] font-medium text-ink transition-colors hover:border-brand-red/50"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-red/10 text-brand-red">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={`/contact?subject=${encodeURIComponent(service.title)}`} className="btn-primary group">
                {service.title}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  );
}
