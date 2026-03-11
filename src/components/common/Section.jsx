export default function Section({ id, children, className = "" }) {
  return (
    <section
      id={id}
      className={`py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-16">
      {label && (
        <p className="text-cyan-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
          {label}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50 dark:text-zinc-50 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-4 flex items-center gap-3">
        <div className="h-px w-12 bg-cyan-500" />
        <div className="h-px w-4 bg-cyan-500/40" />
        <div className="h-px w-2 bg-cyan-500/20" />
      </div>
    </div>
  );
}
