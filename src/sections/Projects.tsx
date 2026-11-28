import { FeaturedCard } from "@/components/projects/FeaturedCard";
import { FeaturedSpotlight } from "@/components/projects/FeaturedSpotlight";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

const spotlight = projects.find((p) => p.spotlight);
const featured = projects.filter((p) => p.featured && !p.spotlight);

const SubHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-8 md:mb-10 text-center">
    <p className="font-semibold uppercase tracking-widest bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
      {title}
    </p>
    <p className="mx-auto mt-3 max-w-2xl font-sans text-sm text-white/60 sm:text-base">
      {subtitle}
    </p>
  </div>
);

export const ProjectsSection = () => {
  return (
    <section className="pb-16 lg:py-24" id="Projects">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-calistoga text-3xl tracking-wide md:text-5xl">
            Projects
          </h2>
          <p className="mt-4 font-sans text-white/60 md:text-lg">
            A startup I&apos;m building, plus fullstack, blockchain, and frontend
            work.
          </p>
        </div>

        <div id="featured-projects" className="mt-12 md:mt-20">
          <SubHeading
            title="Featured Work"
            subtitle="The projects I'm proudest of, starting with what I'm building now."
          />
          {spotlight && <FeaturedSpotlight project={spotlight} />}
          {/* Mobile: sticky stacking cards. Tablet/desktop: grid. */}
          <div className="mt-10 flex flex-col gap-10 md:mt-6 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {featured.map((project, i) => (
              <div
                key={project.title}
                className="sticky rounded-3xl shadow-[0_-16px_40px_rgba(0,0,0,0.45)] md:static md:shadow-none"
                style={{ top: `calc(80px + ${i * 28}px)` }}
              >
                <FeaturedCard project={project} />
              </div>
            ))}
          </div>
        </div>

        <div id="all-projects" className="mt-20 md:mt-28">
          <SubHeading
            title="All Projects"
            subtitle="Filter by stack, from production apps and hackathon builds back to my first projects."
          />
          <ProjectGrid />
        </div>
      </div>
    </section>
  );
};
