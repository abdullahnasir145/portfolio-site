import { createFileRoute } from "@tanstack/react-router";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { projects } from "@/utils/content";
import { pageSeo, projectsStructuredData } from "@/utils/seo";

export const Route = createFileRoute("/projects/")({
  head: () =>
    pageSeo({
      title: "React & React Native Projects — Abdullah Nasir",
      description:
        "Explore software engineer Abdullah Nasir’s React and React Native projects: Hataf AI, Storezal, Tazakkur and Guftaar. Web and mobile applications.",
      path: "/projects",
      image: "/social/projects.png",
      imageAlt: "Web and mobile projects by Abdullah Nasir",
      structuredData: projectsStructuredData(),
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
