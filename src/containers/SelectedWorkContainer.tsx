import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectFeature } from "@/components/projects/ProjectFeature";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { projects } from "@/utils/content";

export function SelectedWorkContainer() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="work" className="section-space container-page scroll-mt-20">
      <SectionHeading
        index="02"
        label="Selected work"
        title="Products I've helped bring to life."
        intro="AI tools, commerce and learning apps — real products in production, for the web and for phones."
      />
      <div className="mt-16 space-y-24 md:space-y-32">
        {featured.map((p, i) => (
          <ProjectFeature key={p.id} project={p} index={i} reversed={i % 2 === 1} />
        ))}
      </div>

      <div className="mt-28">
        <div className="flex items-end justify-between gap-6 border-b border-border-strong pb-4">
          <h3 className="font-display text-xl font-semibold">All projects</h3>
          <Link to="/projects" className="inline-flex items-center gap-2 font-display text-sm text-primary">
            View index <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul>
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
