import { createFileRoute } from "@tanstack/react-router";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { projects } from "@/utils/content";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Abdullah Nasir" },
      { name: "description", content: "Web and mobile projects by Abdullah Nasir, React & React Native developer." },
      { property: "og:title", content: "Projects — Abdullah Nasir" },
      { property: "og:description", content: "Web and mobile projects by Abdullah Nasir." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <section className="container-page section-space">
      <p className="eyebrow">Index</p>
      <h1 className="mt-6 text-display font-semibold">All projects</h1>
      <ul className="mt-12">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
      </ul>
    </section>
  );
}
