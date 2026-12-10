import React from 'react';
import Link from 'next/link';
import { Cpu, MonitorCog, PlugZap, Radio, CircuitBoard, Asterisk } from 'lucide-react';
import { services, servicesSection } from '@/data/site';

const icons = [Cpu, MonitorCog, PlugZap, Radio, CircuitBoard];

function Track({ reverse, variant }: { reverse?: boolean; variant: 'solid' | 'outline' }) {
  const items = (copy: number) =>
    services.map((service, i) => {
      const Icon = icons[i % icons.length];
      return (
        <li key={`${copy}-${service.id}`} className="flex items-center shrink-0">
          <Link
            href={`/services#${service.id}`}
            tabIndex={copy ? -1 : 0}
            className={`flex items-center gap-4 px-6 uppercase font-extrabold tracking-wide transition-colors ${
              variant === 'solid'
                ? 'text-[20px] md:text-[24px] text-white hover:text-ink'
                : 'text-[26px] md:text-[34px] text-transparent [-webkit-text-stroke:1.5px_#16181B] hover:text-ink'
            }`}
          >
            {variant === 'solid' && <Icon className="w-6 h-6 text-white/90" aria-hidden="true" />}
            {service.title}
          </Link>
          <Asterisk
            className={`w-7 h-7 shrink-0 ${variant === 'solid' ? 'text-white/70' : 'text-brand-red'}`}
            aria-hidden="true"
          />
        </li>
      );
    });

  return (
    <div className="group overflow-hidden">
      <div
        className={`flex w-max ${reverse ? 'marquee-right' : 'marquee-left'} group-hover:[animation-play-state:paused]`}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy ? true : undefined}>
            {items(copy)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function ServicesMarquee() {
  return (
    <section aria-label={servicesSection.eyebrow} className="bg-white">
      <div data-dark className="bg-brand-red py-5 border-b-4 border-ink">
        <Track variant="solid" />
      </div>
      <div className="py-5 border-b border-line">
        <Track variant="outline" reverse />
      </div>
    </section>
  );
}
