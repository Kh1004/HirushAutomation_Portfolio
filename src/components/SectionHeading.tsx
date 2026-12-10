import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  href?: string;
  linkLabel?: string;
}

export default function SectionHeading({ title, eyebrow, href, linkLabel }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5 mb-10 md:mb-12">
      <div className="max-w-[640px]">
        <span aria-hidden="true" className="mb-5 block h-1 w-14 bg-brand-red" />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h-section">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="link-more group">
          {linkLabel}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
