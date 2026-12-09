import { ArrowDownRight, Download, Mail, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Hero({ copy }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-100 bg-white bg-subtle-grid"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>{copy.hero.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-blue-600 sm:text-base">
              {copy.hero.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {copy.hero.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800"
              >
                <span>{copy.hero.ctaProjects}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <Download className="h-4 w-4 text-slate-600" />
                <span>{copy.hero.ctaResume}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <span>{copy.hero.ctaContact}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200/70 pt-6 text-sm text-slate-500">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>@{PROFILE.handle}</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                <span>ORCID</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${PROFILE.emails.personal}`}
                className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.emails.personal}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_8px_30px_rgb(15,23,42,0.04)] backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  {copy.hero.specTitle}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                  2024 – 2028
                </span>
              </div>

              <dl className="mt-4 divide-y divide-slate-100">
                {copy.hero.specRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="shrink-0 font-mono text-xs text-slate-500">{row.label}</dt>
                    <dd className="text-right text-sm font-medium text-slate-800">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
