import React from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import CtaBand from '@/components/CtaBand';
import Gallery from '@/components/Gallery';
import PageHeader from '@/components/PageHeader';
import ProjectList from '@/components/ProjectList';
import { pageMetadata } from '@/lib/metadata';
import { photos } from '@/lib/photos';
import { featuredProjectIds, projectReference, projects } from '@/data/site';

export const metadata = pageMetadata(projectReference.title, projectReference.subtitle, '/projects');

const featured = featuredProjectIds.flatMap((id) => projects.filter((p) => p.id === id));

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow={projectReference.subtitle} title={projectReference.title} image={photos.waterPlant} />

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {featured.map((project) => (
            <article
              key={project.id}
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
              <div className="absolute inset-x-0 bottom-0 p-6 transition-all duration-500 group-hover:translate-y-4 group-hover:opacity-0">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-red px-3 py-1.5 text-[12.5px] font-semibold text-white">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.location}
                </span>
                <h2 className="mt-3 text-[20px] font-bold leading-snug !text-white">{project.title}</h2>
              </div>

              {/* on hover: red panel with client and role */}
              <div className="absolute inset-x-0 bottom-0 flex translate-y-full flex-col gap-2 bg-brand-red/95 p-6 text-white transition-transform duration-500 ease-out group-hover:translate-y-0">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/80">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.location}
                </span>
                <span className="text-[20px] font-bold leading-snug">{project.title}</span>
                <span className="text-[14px] text-white/90">
                  {projectReference.clientLabel}: {project.client}
                </span>
                {project.executedFor && (
                  <span className="text-[14px] text-white/90">
                    {projectReference.executedForLabel} {project.executedFor}
                  </span>
                )}
                <span className="mt-1 border-t border-white/25 pt-3 text-[13.5px] font-semibold">{project.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectList />
      <Gallery />
      <CtaBand />
    </>
  );
}
