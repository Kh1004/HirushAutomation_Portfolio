import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/metadata';
import { photos } from '@/lib/photos';
import { productIcons } from '@/components/icons/productIcons';
import { products, productsSection } from '@/data/site';

export const metadata = pageMetadata(
  productsSection.heading,
  products.map((p) => `${p.name}: ${p.tagline}`).join('. '),
  '/products'
);

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow={productsSection.eyebrow}
        title={productsSection.heading}
        image={photos.controlRoom}
      />

      <div className="bg-mist py-16 md:py-24">
        <div className="container-page grid gap-8 md:grid-cols-2">
          {products.map((product, idx) => (
            <article
              key={product.id}
              id={product.id}
              className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_24px_50px_-28px_rgba(184,16,5,0.55)]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100" />
              <div className="relative aspect-[16/10] overflow-hidden bg-night">
                <Image
                  src={product.image}
                  alt={`${product.name} — ${product.tagline}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
                <span className="absolute right-0 top-0 rounded-bl-xl bg-night/80 px-3 py-1.5 text-[12px] font-bold tracking-wider text-white">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="relative flex flex-1 flex-col px-6 pb-7 pt-11 md:px-8">
                <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red p-3.5 text-white shadow-lg md:left-8">
                  {productIcons[product.icon]}
                </span>
                <h2 className="text-[24px] font-bold text-ink">{product.name}</h2>
                <p className="mb-6 mt-1 text-[14.5px]">{product.tagline}</p>
                <ul className="mb-8 grid gap-2.5">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[14px] text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-red/10 text-brand-red">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?subject=${encodeURIComponent(product.name)}`}
                  className="btn-primary group/btn mt-auto w-full sm:w-auto sm:self-start"
                >
                  {product.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
