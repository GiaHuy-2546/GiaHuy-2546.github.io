import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function SkillsSection({ copy }) {
  return (
    <section id="skills" className="border-b border-slate-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index={copy.skills.index}
            title={copy.skills.title}
            subtitle={copy.skills.subtitle}
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {copy.skills.groups.map((group, idx) => (
            <Reveal key={group.title} delay={(idx % 2) * 90}>
              <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-slate-300">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-semibold tracking-tight text-slate-900">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">
                    {group.items.length}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50/50 hover:text-slate-900"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
