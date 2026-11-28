import { Card } from "@/components/Cards";
import type { Project } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";
import { ProjectLinkButton } from "./ProjectLinkButton";
import { TechChips } from "./TechChips";

const hostOf = (link: string) =>
  link ? new URL(link).hostname.replace(/^www\./, "") : "";

export const FeaturedCard = ({ project }: { project: Project }) => {
  const comingSoon = project.status === "coming-soon";

  return (
    <Card className="group flex h-full flex-col p-4 md:p-5 transition-colors duration-300 md:hover:bg-gray-700/50">
      <ProjectImage
        image={project.image}
        alt={project.title}
        browser
        url={comingSoon ? "Deploying soon…" : hostOf(project.link)}
      />

      <div className="mt-5 flex flex-1 flex-col px-1">
        <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-widest">
          <span className="truncate bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
            {project.company}
          </span>
          <span className="shrink-0 text-white/40">{project.year}</span>
        </div>

        <h4 className="mt-2 font-calistoga text-2xl">{project.title}</h4>
        {project.description && (
          <p className="mt-2 text-sm leading-relaxed text-white/60">
            {project.description}
          </p>
        )}

        {project.tech?.length ? (
          <div className="mt-4">
            <TechChips tech={project.tech} />
          </div>
        ) : null}

        <div className="mt-auto pt-6">
          <ProjectLinkButton
            link={project.link}
            variant="outline"
            className="w-full"
          />
        </div>
      </div>
    </Card>
  );
};
