export default function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-wider text-blue-600">
          {index} /
        </span>
        <span className="h-px w-8 bg-slate-200" aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-slate-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}
