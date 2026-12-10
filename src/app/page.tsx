import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CircuitBoard, Cpu, DraftingCompass, Headset, MapPin, Zap } from 'lucide-react';
import ServicesMarquee from '@/components/ServicesMarquee';
import Hero3D from '@/components/Hero3D';
import CtaBand from '@/components/CtaBand';
import SectionHeading from '@/components/SectionHeading';
import ToolsSection from '@/components/ToolsSection';
import { industryIcons } from '@/components/icons/industryIcons';
import { productIcons } from '@/components/icons/productIcons';
import { photos } from '@/lib/photos';
import {
  about,
  contactSection,
  featuredProjectIds,
  hero,
  offices,
  industries,
  industriesSection,
  products,
  productsSection,
  projectReference,
  projects,
  sectionVisibility,
  services,
  servicesSection,
  site,
  trainings,
  trainingsSection,
} from '@/data/site';

const featured = featuredProjectIds.flatMap((id) => projects.filter((p) => p.id === id));

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        data-dark
        className="relative overflow-hidden bg-night"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 70% at 85% 85%, rgba(214,16,3,0.8), transparent 70%), radial-gradient(ellipse 55% 60% at 90% 10%, rgba(184,16,5,0.85), transparent 70%), radial-gradient(ellipse 50% 60% at 5% 100%, rgba(184,16,5,0.45), transparent 70%), linear-gradient(120deg, #111315 0%, #1d0d0c 45%, #3d0a06 100%)',
        }}
      >
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.16]">
          <defs>
            <pattern id="hero-circuit" width="160" height="160" patternUnits="userSpaceOnUse">
              <path
                d="M0 40 H50 L70 60 H120 M160 100 H110 L90 120 H40 L20 140 H0 M80 0 V30 L100 50 V90 M60 160 V130 L40 110"
                fill="none"
                stroke="#fff"
                strokeWidth="1.2"
              />
              <circle cx="120" cy="60" r="3.5" fill="none" stroke="#fff" strokeWidth="1.2" />
              <circle cx="40" cy="120" r="3.5" fill="none" stroke="#fff" strokeWidth="1.2" />
              <circle cx="100" cy="90" r="3.5" fill="#fff" />
              <circle cx="50" cy="40" r="2.5" fill="#fff" />
            </pattern>
            <linearGradient id="hero-fade" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0.35" />
              <stop offset="1" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            <mask id="hero-mask">
              <rect width="100%" height="100%" fill="url(#hero-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-circuit)" mask="url(#hero-mask)" />
        </svg>
        <div
          aria-hidden="true"
          className="hero-drift absolute -right-32 top-1/3 h-[520px] w-[520px] rounded-full bg-brand-red-light/30 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-brand-red-light to-transparent"
        />
        <div className="container-page relative min-h-svh grid lg:grid-cols-[0.9fr_1.1fr] items-center gap-8 lg:gap-6 pt-32 pb-14 lg:pt-28 lg:pb-8">
          <div>
            <p className="text-[14px] font-semibold text-white/85 mb-4">{hero.subheading}</p>
            <span aria-hidden="true" className="block w-14 h-1 bg-brand-red-light mb-6" />
            <h1 className="max-w-[620px] text-[38px] sm:text-[48px] xl:text-[60px] font-bold leading-[1.06] tracking-[-0.025em] !text-white">
              {hero.heading}
            </h1>
            <p className="max-w-[560px] text-[16px] sm:text-[17px] leading-[1.7] text-white/80 mt-6">
              {hero.description.split('. ')[0]}.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href={hero.primaryCta.href} className="btn-primary !bg-white !text-brand-red hover:!bg-white/90">
                {hero.primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href={hero.secondaryCta.href} className="btn-ghost">
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
          <Hero3D />
        </div>
        <a
          href="#about"
          aria-label={about.title}
          className="absolute bottom-5 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border-2 border-white/60 pt-1.5 md:flex"
        >
          <span className="hero-wheel block h-2 w-1 rounded-full bg-white" />
        </a>
      </section>

      {/* Services marquee */}
      <ServicesMarquee />

      {/* About */}
      <section id="about" className="relative overflow-hidden scroll-mt-24">
        <div className="container-page relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          {/* Image with offset frame and office card */}
          <div className="relative pl-6 sm:pb-12 sm:pl-10">
            <div aria-hidden="true" className="absolute bottom-0 left-0 h-[72%] w-[62%] rounded-2xl bg-brand-red" />
            <div aria-hidden="true" className="absolute -top-5 right-6 hidden h-24 w-24 border-r-4 border-t-4 border-night sm:block" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(20,20,24,0.45)]">
              <Image
                src={photos.factory}
                alt={about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-8 ml-auto w-[85%] rounded-xl bg-night p-5 text-white shadow-xl sm:absolute sm:-bottom-2 sm:right-[-1.5rem] sm:mt-0 sm:w-[300px] sm:p-6">
              <ul className="space-y-3">
                {offices.map((o) => (
                  <li key={o.id} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                    <div>
                      <div className="text-[15px] font-semibold leading-tight">{o.country}</div>
                      <div className="text-[13px] text-white/60">{o.company}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Text */}
          <div className="relative">
            <span aria-hidden="true" className="mb-6 block h-1 w-14 bg-brand-red" />
            <h2 className="h-section mb-6">{about.title}</h2>
            <p className="border-l-2 border-line pl-5 text-[17px] leading-[1.85] mb-9">{about.intro[0]}</p>
            <Link href="/about" className="btn-primary">
              {about.title}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities: the four stages happen in order */}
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

      {/* Services */}
      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.heading}
          href="/services"
          linkLabel={servicesSection.eyebrow}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service) => (
            <Link key={service.id} href={`/services#${service.id}`} className="group">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </span>
              <h3 className="mt-5 text-[20px] font-bold text-ink group-hover:text-brand-red">
                {service.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] line-clamp-2">{service.shortDescription}</p>
              <span aria-hidden="true" className="block h-[3px] w-10 mt-4 bg-brand-red transition-all group-hover:w-20" />
            </Link>
          ))}
          {/* five services: the sixth cell completes the grid */}
          <Link
            href="/contact"
            className="group relative flex flex-col justify-end gap-4 overflow-hidden rounded-2xl bg-night p-8 min-h-[260px]"
          >
            {/* background design */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-brand-red via-brand-red-dark to-night transition-opacity duration-500"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-56 w-56 rotate-45 opacity-20 [background-image:repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_14px)]"
            />
            <Headset
              aria-hidden="true"
              strokeWidth={1}
              className="absolute right-6 top-8 h-28 w-28 text-white/15 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/80 to-transparent" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-24 bg-white transition-all duration-500 group-hover:w-full" />
            <span className="relative text-[14px] font-semibold text-white/70">{contactSection.eyebrow}</span>
            <span className="relative text-[30px] font-bold leading-tight text-white">{contactSection.heading}</span>
            <span className="relative inline-flex items-center gap-2 text-[15px] font-semibold text-white">
              {hero.secondaryCta.label}
              <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* Industries over the water plant */}
      <section data-dark className="relative overflow-hidden bg-night">
        <Image src={photos.waterPlant} alt="" fill sizes="100vw" className="object-cover grayscale" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(115deg,rgba(17,19,21,0.96)_0%,rgba(17,19,21,0.9)_38%,rgba(122,12,5,0.88)_78%,rgba(184,16,5,0.85)_100%)]"
        />
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-[0.1] [mask-image:linear-gradient(to_left,#000,transparent_70%)]"
        >
          <defs>
            <pattern id="ind-circuit" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M0 40h24l10-10h22M56 30V12M40 80V56l10-10h30" fill="none" stroke="#fff" strokeWidth="1" />
              <circle cx="56" cy="10" r="3" fill="none" stroke="#fff" />
              <circle cx="24" cy="40" r="2.2" fill="#fff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ind-circuit)" />
        </svg>
        <div className="container-page relative py-20 md:py-28">
          <span aria-hidden="true" className="mb-6 block h-1 w-14 bg-brand-red-light" />
          <h2 className="h-section !text-white mb-12">{industriesSection.heading}</h2>
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {industries.map((industry, idx) => (
              <Link
                key={industry.id}
                href={`/about#${industry.id}`}
                className="group relative flex items-center gap-4 overflow-hidden border border-white/10 bg-white/[0.04] p-5 backdrop-blur-[2px] transition-colors duration-300 hover:border-brand-red-light hover:bg-brand-red md:p-6"
              >
                <span aria-hidden="true" className="absolute left-0 top-0 h-0 w-[3px] bg-white transition-all duration-500 group-hover:h-full" />
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-red text-white transition-colors duration-300 group-hover:bg-white group-hover:text-brand-red">
                  <span className="block h-6 w-6">{industryIcons[industry.icon]}</span>
                </span>
                <span className="flex-1 text-[15px] font-semibold leading-snug text-white md:text-[16px]">{industry.name}</span>
                <span
                  aria-hidden="true"
                  className="text-[34px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] transition-colors duration-300 group-hover:[-webkit-text-stroke:1px_rgba(255,255,255,0.7)]"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
            <Link
              href="/contact"
              className="group relative flex items-center gap-4 overflow-hidden bg-white p-5 transition-colors duration-300 hover:bg-mist md:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-red text-white">
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="flex-1 text-[15px] font-semibold leading-snug text-ink md:text-[16px]">{hero.secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </section>

      {sectionVisibility.tools && <ToolsSection />}

      {/* Products */}
      <section className="bg-mist py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow={productsSection.eyebrow}
            title={productsSection.heading}
            href="/products"
            linkLabel={productsSection.eyebrow}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {products.map((product, idx) => (
              <Link
                key={product.id}
                href={`/products#${product.id}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_24px_50px_-28px_rgba(184,16,5,0.55)]"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative block aspect-[4/3] overflow-hidden bg-night">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
                  <span className="absolute right-0 top-0 rounded-bl-xl bg-night/80 px-3 py-1.5 text-[12px] font-bold tracking-wider text-white">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </span>
                <span className="relative flex flex-1 flex-col px-6 pb-6 pt-10 md:px-7">
                  <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red p-3.5 text-white shadow-lg transition-colors duration-300 group-hover:bg-night md:left-7">
                    {productIcons[product.icon]}
                  </span>
                  <h3 className="text-[19px] font-bold text-ink transition-colors group-hover:text-brand-red">{product.name}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.65]">{product.tagline}</p>
                  <span className="mt-auto flex items-center justify-between pt-6">
                    <span aria-hidden="true" className="block h-[3px] w-10 bg-brand-red transition-all duration-300 group-hover:w-20" />
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors duration-300 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/products" className="btn-primary group">
              More Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Projects and clients */}
      <section className="container-page py-20 md:py-28">
        <SectionHeading
          title={projectReference.title}
          href="/projects"
          linkLabel={projectReference.allProjectsLabel}
        />
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {featured.map((project) => (
            <Link
              key={project.id}
              href="/projects"
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-night sm:aspect-[4/3] md:aspect-[4/5]"
            >
              <Image
                src={project.image ?? photos.controlRoom}
                alt={project.imageAlt ?? `${project.title} — ${project.client}`}
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />

              {/* always visible: location and title */}
              <span className="absolute inset-x-0 bottom-0 p-6 transition-all duration-500 group-hover:translate-y-4 group-hover:opacity-0">
                <span className="inline-flex items-center gap-1.5 bg-brand-red px-3 py-1.5 text-[12.5px] font-semibold text-white">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.location}
                </span>
                <h3 className="mt-3 text-[20px] font-bold leading-snug text-white">{project.title}</h3>
              </span>

              {/* on hover: red panel slides up with the client */}
              <span className="absolute inset-x-0 bottom-0 flex translate-y-full flex-col gap-3 bg-brand-red/95 p-6 transition-transform duration-500 ease-out group-hover:translate-y-0">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/80">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.location}
                </span>
                <span className="text-[20px] font-bold leading-snug text-white">{project.title}</span>
                <span className="flex items-center justify-between gap-3 border-t border-white/25 pt-3">
                  <span className="text-[14px] font-semibold text-white">{project.client}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-white text-brand-red">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Training */}
      <section className="relative overflow-hidden border-t border-line py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(#E2E2DF_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]"
        />
        <div className="container-page relative">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span aria-hidden="true" className="mb-5 block h-1 w-14 bg-brand-red" />
              <p className="eyebrow">{trainingsSection.eyebrow}</p>
              <h2 className="h-section">{trainingsSection.heading}</h2>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trainings.map((training, idx) => {
              const Icon = [Zap, Cpu, CircuitBoard, DraftingCompass][idx % 4];
              return (
                <Link
                  key={training.id}
                  href={`/trainings#${training.id}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-night hover:bg-night hover:shadow-[0_30px_60px_-30px_rgba(17,19,21,0.7)]"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[40px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_#E2E2DF] transition-all duration-300 group-hover:[-webkit-text-stroke:1.5px_rgba(255,255,255,0.25)]"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <h3 className="mt-8 text-[19px] font-bold leading-snug text-ink transition-colors group-hover:text-white">
                    {training.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] line-clamp-3 transition-colors group-hover:text-white/65">
                    {training.description}
                  </p>
                  <span className="mt-auto flex items-center justify-between pt-7">
                    <span aria-hidden="true" className="block h-[3px] w-10 bg-brand-red transition-all duration-300 group-hover:w-20" />
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors duration-300 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
