import { Card } from "@/components/Cards";
import { categoryLabels, type Project } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";
import { ProjectLinkButton } from "./ProjectLinkButton";
import { TechChips } from "./TechChips";

export const FeaturedCard = ({ project }: { project: Project }) => {
  return (
    <Card className="group flex flex-col p-5 md:p-6 transition-transform duration-300 hover:-translate-y-1">
      <ProjectImage image={project.image} alt={project.title} />

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-xs font-semibold uppercase tracking-widest text-transparent">
            {project.company} &bull; {project.year}
          </span>
          {project.status === "coming-soon" ? (
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-amber-200">
              Coming soon
            </span>
          ) : (
            <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-white/50">
              {categoryLabels[project.category]}
            </span>
          )}
        </div>

        <h4 className="mt-3 font-calistoga text-2xl">{project.title}</h4>
        {project.description && (
          <p className="mt-2 text-sm text-white/60">{project.description}</p>
        )}

        <div className="mt-4">
          <TechChips tech={project.tech} />
        </div>

        <div className="mt-auto pt-6">
          <ProjectLinkButton link={project.link} className="w-full" />
        </div>
      </div>
    </Card>
  );
};
