export const TechChips = ({ tech }: { tech?: string[] }) => {
  if (!tech?.length) return null;
  return (
    <div>
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-white/40">
        Built with
      </p>
      <ul className="flex flex-wrap gap-1.5 sm:gap-2">
        {tech.map((t) => (
          <li
            key={t}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70 sm:px-3 sm:text-xs"
          >
            <span className="size-1.5 rounded-full bg-gradient-to-r from-teal-300 to-cyan-400" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
};
