import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function ContactSection({ copy }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore silently.
    }
  };

  return (
    <>
      <section id="contact" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              index={copy.contact.index}
              title={copy.contact.title}
              subtitle={copy.contact.subtitle}
            />
          </Reveal>

          <Reveal delay={90}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                {/* Personal Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-slate-500 uppercase">
                      {copy.contact.personalEmailLabel}
                    </p>
                    <a
                      href={`mailto:${PROFILE.emails.personal}`}
                      className="mt-1 block truncate text-sm font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {PROFILE.emails.personal}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('personal', PROFILE.emails.personal)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
                    aria-label={`${copy.contact.copyEmail} ${PROFILE.emails.personal}`}
                  >
                    {copiedKey === 'personal' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">{copy.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Academic Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-slate-500 uppercase">
                      {copy.contact.schoolEmailLabel}
                    </p>
                    <a
                      href={`mailto:${PROFILE.emails.university}`}
                      className="mt-1 block truncate text-sm font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {PROFILE.emails.university}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('university', PROFILE.emails.university)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
                    aria-label={`${copy.contact.copyEmail} ${PROFILE.emails.university}`}
                  >
                    {copiedKey === 'university' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">{copy.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
                  >
                    <Phone className="h-3.5 w-3.5 text-slate-500" />
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-slate-500" />
                    <span>{copy.contact.githubLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-slate-500" />
                    <span>{copy.contact.linkedinLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.links.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-slate-500" />
                    <span>{copy.contact.orcidLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>

                <a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <FileText className="h-4 w-4" />
                  <span>{copy.contact.downloadCv}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-700">{PROFILE.name}</span>
            <span aria-hidden="true">•</span>
            <span>{copy.footer.builtWith}</span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            <span>{copy.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
