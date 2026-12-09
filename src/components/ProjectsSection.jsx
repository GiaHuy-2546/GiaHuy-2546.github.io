import { useMemo, useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectModal';

export default function ProjectsSection({ copy, lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleFilterChange = (categoryId) => {
    setHasFiltered(true);
    setActiveCategory(categoryId);
  };

  return (
    <section id="projects" className="border-b border-slate-100 bg-slate-50/45 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index={copy.projects.index}
            title={copy.projects.title}
            subtitle={copy.projects.subtitle}
          />
        </Reveal>

        {/* Category Filter Bar */}
        <Reveal delay={60}>
          <div
            className="mb-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Project categories"
          >
            {copy.projects.filters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={hasFiltered ? 0 : (idx % 2) * 90}
              immediate={hasFiltered}
            >
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:border-slate-300 hover:shadow-[0_12px_32px_rgb(15,23,42,0.06)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.eventLabel && (
                        <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50/70 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
                          {project.eventLabel[lang]}
                        </span>
                      )}
                      {project.inResume && (
                        <span className="inline-flex items-center rounded-md border border-blue-200/80 bg-blue-50/70 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                          {copy.projects.resumeBadge}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.tagline[lang]}
                  </p>

                  {/* Key Metrics */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  {/* Stack preview */}
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-slate-500 after:ml-1.5 after:text-slate-300 after:content-['•'] last:after:content-none"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="font-mono text-xs text-slate-400">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100"
                    >
                      <Layers className="h-3.5 w-3.5 text-slate-600" />
                      <span>{copy.projects.detailsBtn}</span>
                    </button>

                    <div className="flex items-center gap-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                        >
                          <span>{copy.projects.demoBtn}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-blue-700"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>{copy.projects.sourceBtn}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          copy={copy}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
