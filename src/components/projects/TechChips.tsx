export const TechChips = ({ tech }: { tech?: string[] }) => {
  if (!tech?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
        >
          {t}
        </li>
      ))}
    </ul>
  );
};
