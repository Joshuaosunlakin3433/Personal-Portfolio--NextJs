"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import { Card } from "@/components/Cards";
import {
  categoryLabels,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectImage } from "./ProjectImage";

type Filter = "all" | ProjectCategory;

const filters: Filter[] = ["all", "fullstack", "blockchain", "frontend", "legacy"];
const INITIAL_COUNT = 6;

const CompactCard = ({ project }: { project: Project }) => {
  const content = (
    <Card className="group flex h-full items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-gray-700/60 after:rounded-2xl md:block md:rounded-3xl md:p-4 md:after:rounded-3xl">
      <ProjectImage
        image={project.image}
        alt={project.title}
        className="w-24 shrink-0 rounded-lg sm:w-32 md:w-full md:rounded-xl"
      />
      <div className="flex min-w-0 flex-1 items-center justify-between gap-2 sm:gap-3 md:mt-4 md:items-start">
        <div className="min-w-0">
          <p className="line-clamp-2 text-[13px] font-semibold sm:text-sm md:truncate md:text-base">
            {project.title}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40 md:text-xs">
            {categoryLabels[project.category]} · {project.year}
          </p>
        </div>
        {project.link ? (
          <span className="inline-flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-transparent group-hover:bg-white group-hover:text-gray-950">
            <ArrowUpRightIcon className="size-4" />
          </span>
        ) : (
          <span className="shrink-0 rounded-full border border-amber-300/30 px-2.5 py-1 text-[10px] uppercase tracking-widest text-amber-200">
            Soon
          </span>
        )}
      </div>
    </Card>
  );

  return project.link ? (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} (opens live site)`}
      className="block h-full rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300"
    >
      {content}
    </a>
  ) : (
    content
  );
};

export const ProjectGrid = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: projects.length,
      fullstack: 0,
      blockchain: 0,
      frontend: 0,
      legacy: 0,
    };
    projects.forEach((p) => (c[p.category] += 1));
    return c;
  }, []);

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0 [scrollbar-width:none]"
      >
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(f);
                setShowAll(false);
              }}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold sm:text-sm md:px-4 md:py-2 transition-colors duration-300 ${
                active
                  ? "border-transparent bg-white text-gray-950"
                  : "border-white/15 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {f === "all" ? "All" : categoryLabels[f]}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  active ? "bg-gray-950/10" : "bg-white/10"
                }`}
              >
                {counts[f]}
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul
        layout
        className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <CompactCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {filtered.length > INITIAL_COUNT && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowAll((s) => !s)}
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 px-6 font-semibold transition-all duration-300 hover:scale-105 hover:bg-white/10"
          >
            {showAll
              ? "Show less"
              : `Show all ${filtered.length} projects`}
          </button>
        </div>
      )}
    </div>
  );
};
