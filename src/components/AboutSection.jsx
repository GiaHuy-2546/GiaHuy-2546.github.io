import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function AboutSection({ copy }) {
  return (
    <section id="about" className="border-b border-slate-100 bg-slate-50/45 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index={copy.about.index}
            title={copy.about.title}
            subtitle={copy.about.subtitle}
          />
        </Reveal>

        <Reveal delay={80}>
          <p className="mb-10 max-w-3xl text-base leading-relaxed text-slate-600">
            {copy.about.bio}
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {copy.about.pillars.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={120 + idx * 90}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:border-slate-300 hover:shadow-[0_10px_28px_rgb(15,23,42,0.04)]">
                <div>
                  <span className="font-mono text-xs font-medium text-slate-400">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {tag}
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
