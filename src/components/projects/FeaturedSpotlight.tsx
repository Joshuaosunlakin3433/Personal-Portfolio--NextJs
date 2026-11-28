import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import { Card } from "@/components/Cards";
import type { Project } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";
import { ProjectLinkButton } from "./ProjectLinkButton";
import { TechChips } from "./TechChips";

export const FeaturedSpotlight = ({ project }: { project: Project }) => {
  const hostname = project.link
    ? new URL(project.link).hostname.replace(/^www\./, "")
    : "";

  return (
    <Card className="group p-4 md:p-10">
      {/* soft glow behind the screenshot */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div className="grid gap-6 md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center">
        <div className="px-2 pb-2 md:p-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gray-950">
              {project.company}
            </span>
            {project.status === "live" && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Live
              </span>
            )}
          </div>

          <h3 className="mt-5 font-calistoga text-3xl sm:text-4xl md:text-5xl">
            {project.title}
          </h3>
          {project.description && (
            <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
              {project.description}
            </p>
          )}

          <ul className="mt-6 flex flex-col gap-3 font-sans">
            {project.results.map((r) => (
              <li
                key={r.title}
                className="flex items-start gap-2 text-sm text-white/60"
              >
                <CheckCircleIcon className="mt-px size-5 shrink-0" />
                <span>{r.title}</span>
              </li>
            ))}
          </ul>

          {project.tech?.length ? (
            <div className="mt-6">
              <TechChips tech={project.tech} />
            </div>
          ) : null}

          <ProjectLinkButton
            link={project.link}
            label={hostname ? `Visit ${hostname}` : undefined}
            className="mt-8 w-full md:w-auto"
          />
        </div>

        <ProjectImage
          image={project.image}
          alt={project.title}
          browser
          natural
          url={hostname}
          priority
          sizes="(min-width: 1200px) 55vw, 100vw"
          className="order-first lg:order-none"
        />
      </div>
    </Card>
  );
};
