import React from 'react';
import ContactSection from '@/components/ContactSection';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/metadata';
import { photos } from '@/lib/photos';
import { contactSection, offices, site } from '@/data/site';

export const metadata = pageMetadata(
  contactSection.eyebrow,
  `${site.name}: ${offices.map((o) => o.country).join(' · ')}. ${site.email}`,
  '/contact'
);

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow={contactSection.eyebrow} title={contactSection.heading} image={photos.controlRoom} />
      <ContactSection />
    </>
  );
}
