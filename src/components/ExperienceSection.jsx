import { BookOpen, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function ExperienceSection({ copy }) {
  return (
    <section id="experience" className="border-b border-slate-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index={copy.experience.index}
            title={copy.experience.title}
            subtitle={copy.experience.subtitle}
          />
        </Reveal>

        {/* Peer-Reviewed Publications */}
        <Reveal delay={80}>
          <div className="mb-14 rounded-2xl border border-blue-200/80 bg-blue-50/35 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-blue-700">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{copy.experience.publicationsLabel}</span>
              </span>
              <a
                href={PROFILE.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-blue-700"
              >
                <span>ORCID: 0009-0009-0541-5209</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-5 divide-y divide-blue-200/60">
              {copy.publications.map((pub) => (
                <div key={pub.title} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                    {pub.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-slate-600">
                    {pub.authors.map((author, idx) => (
                      <span key={author}>
                        <span
                          className={
                            author === pub.highlightAuthor
                              ? 'font-semibold text-slate-900 underline decoration-blue-400/70 underline-offset-4'
                              : ''
                          }
                        >
                          {author}
                        </span>
                        {idx < pub.authors.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>

                  <p className="mt-1 font-mono text-xs font-medium text-blue-700">
                    {pub.venue}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative space-y-10 border-l border-slate-200 pl-6 sm:pl-8">
          {copy.experience.items.map((item, idx) => (
            <Reveal key={`${item.org}-${idx}`} delay={idx * 90}>
              <article className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-white sm:-left-[37px]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-slate-600">{item.org}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-600">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {item.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
