import { Award, ExternalLink, GraduationCap, Languages } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function EducationSection({ copy, lang }) {
  return (
    <section id="education" className="border-b border-slate-100 bg-slate-50/45 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index={copy.education.index}
            title={copy.education.title}
            subtitle={copy.education.subtitle}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* University Card */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    {PROFILE.education.period[lang]}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                  {PROFILE.education.institution[lang]}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {PROFILE.education.faculty[lang]}
                </p>
                <p className="mt-2 text-base font-semibold text-blue-700">
                  {PROFILE.education.degree[lang]}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3">
                <span className="font-mono text-xs font-medium text-slate-600">
                  {copy.education.gpaLabel}
                </span>
                <span className="font-mono text-lg font-bold text-slate-900">
                  {PROFILE.education.gpa}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Awards, Languages & ORCID */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={90}>
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <Award className="h-4 w-4 text-blue-600" />
                  <span>{copy.education.awardsLabel}</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {PROFILE.awards.map((award) => (
                    <li
                      key={award.title.en}
                      className="flex flex-col gap-0.5 text-sm text-slate-700"
                    >
                      <span className="font-medium text-slate-900">{award.title[lang]}</span>
                      <span className="font-mono text-xs text-slate-500">
                        {award.period[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <Languages className="h-4 w-4 text-blue-600" />
                  <span>{copy.education.languagesLabel}</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {PROFILE.languages.map((item) => (
                    <div
                      key={item.name.en}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/70 px-3.5 py-2.5"
                    >
                      <p className="text-xs font-medium text-slate-500">{item.name[lang]}</p>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-slate-900">
                        {item.level[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                  <span className="font-mono text-slate-500">
                    {copy.education.researchIdLabel}
                  </span>
                  <a
                    href={PROFILE.links.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-medium text-blue-700 hover:underline"
                  >
                    <span>0009-0009-0541-5209</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
