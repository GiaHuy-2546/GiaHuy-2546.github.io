import { useEffect } from 'react';
import { ArrowUpRight, FolderGit2, Globe, X } from 'lucide-react';

export default function ProjectModal({ project, copy, lang, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-blue-600">
                {project.year}
              </span>
              {project.eventLabel && (
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
                  {project.eventLabel[lang]}
                </span>
              )}
              {project.inResume && (
                <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                  {copy.projects.resumeBadge}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              {project.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            aria-label={copy.projects.modalClose}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          {project.tagline[lang]}
        </p>

        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            {copy.projects.modalHighlights}
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {project.highlights[lang].map((point, index) => (
              <li key={index} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            {copy.projects.modalArchitecture}
          </h4>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.repoUrl || project.demoUrl || project.secondaryRepoUrl) && (
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>GitHub {copy.projects.sourceBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
              >
                <Globe className="h-4 w-4" />
                <span>{copy.projects.demoBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.secondaryRepoUrl && (
              <a
                href={project.secondaryRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>Online_license_detection</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
