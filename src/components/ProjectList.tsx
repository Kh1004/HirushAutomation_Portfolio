'use client';

import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { projectFilters, projectReference, projects } from '@/data/site';
import type { ProjectFilterKey } from '@/data/site';

export default function ProjectList() {
  const [filter, setFilter] = useState<ProjectFilterKey>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const matches = (id: (typeof projects)[number]) =>
    (filter === 'all' || id.capability === filter) &&
    (!q ||
      [id.title, id.client, id.executedFor ?? '', id.role, id.location].some((v) =>
        v.toLowerCase().includes(q)
      ));
  const shown = projects.filter(matches).length;

  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="container-page">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex flex-wrap gap-2">
          {projectFilters.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={filter === option.key}
              onClick={() => setFilter(option.key)}
              className={`rounded-lg border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${
                filter === option.key
                  ? 'bg-brand-red border-brand-red text-white'
                  : 'bg-white border-line text-ink hover:border-brand-red hover:text-brand-red'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <label className="relative w-full md:w-[340px]">
          <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects"
            placeholder="Search by project, client, or location (Singapore, Sri Lanka)..."
            className="w-full h-11 pl-11 pr-4 rounded-lg bg-white border border-line text-[13.5px] text-ink focus:outline-none focus:border-brand-red"
          />
        </label>
      </div>

      <ul className="overflow-hidden rounded-2xl border border-line border-t-[3px] border-t-brand-red bg-white divide-y divide-line">
        {/* every project stays in the page for search engines; non-matches are only hidden */}
        {projects.map((project) => (
          <li
            key={project.id}
            hidden={!matches(project)}
            className="group px-5 md:px-7 py-4 grid md:grid-cols-12 gap-x-6 gap-y-1 items-center transition-colors hover:bg-mist"
          >
            <h3 className="md:col-span-5 flex items-start gap-3 text-[15px] font-semibold text-ink leading-snug transition-colors group-hover:text-brand-red">
              <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 bg-brand-red" />
              {project.title}
            </h3>
            <p className="md:col-span-5 text-[13px] text-body">
              {projectReference.clientLabel}: {project.client}
              <span className="block text-neutral-500">{project.role}</span>
            </p>
            <p className="md:col-span-2 md:justify-self-end flex items-center gap-1.5 text-[12.5px] text-ink">
              <MapPin className="w-3.5 h-3.5 text-brand-red" />
              {project.location}
            </p>
          </li>
        ))}
        {shown === 0 && (
          <li className="py-14 text-center text-[14px] text-body">
            No projects matched &ldquo;{query}&rdquo;.
          </li>
        )}
      </ul>
      </div>
    </section>
  );
}
