import React from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import HeroSlider from '@/components/HeroSlider';
import ScrollToTop from '@/components/ScrollToTop';
import { sectionVisibility } from '@/data/site';

const SectionFallback = ({ minH }: { minH: string }) => (
  <div aria-hidden="true" className={minH} />
);

const AboutSection = dynamic(() => import('@/components/AboutSection'), {
  loading: () => <SectionFallback minH="min-h-[560px]" />,
});
const FeaturedServices = dynamic(() => import('@/components/FeaturedServices'), {
  loading: () => <SectionFallback minH="min-h-[720px]" />,
});
const ToolsSection = dynamic(() => import('@/components/ToolsSection'), {
  loading: () => <SectionFallback minH="min-h-[420px]" />,
});
const ProductsSection = dynamic(() => import('@/components/ProductsSection'), {
  loading: () => <SectionFallback minH="min-h-[720px]" />,
});
const ProjectsSection = dynamic(() => import('@/components/ProjectsSection'), {
  loading: () => <SectionFallback minH="min-h-[960px]" />,
});
const TrainingsSection = dynamic(() => import('@/components/TrainingsSection'), {
  loading: () => <SectionFallback minH="min-h-[560px]" />,
});
const IndustriesServed = dynamic(() => import('@/components/IndustriesServed'), {
  loading: () => <SectionFallback minH="min-h-[560px]" />,
});
const ContactSection = dynamic(() => import('@/components/ContactSection'), {
  loading: () => <SectionFallback minH="min-h-[760px]" />,
});
const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <SectionFallback minH="min-h-[320px]" />,
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#333333] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSlider />
        <AboutSection />
        <FeaturedServices />
        {sectionVisibility.tools && <ToolsSection />}
        <ProductsSection />
        <ProjectsSection />
        <TrainingsSection />
        <IndustriesServed />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
