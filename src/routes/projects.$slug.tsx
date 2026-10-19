import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MediaImage } from "@/components/common/MediaImage";
import { getAdjacentProjects, getProjectBySlug } from "@/utils/content";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.project.title} — Abdullah Nasir` : "Project — Abdullah Nasir" },
      { name: "description", content: loaderData?.project.summary ?? "Project case study." },
      { property: "og:title", content: loaderData?.project.title ?? "Project" },
      { property: "og:description", content: loaderData?.project.summary ?? "Project case study." },
    ],
  }),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const { previous, next } = getAdjacentProjects(project.slug);
  const links = Object.entries(project.links).filter(([, v]) => v) as [string, string][];
  return (
    <article className="container-page section-space">
      <Link to="/projects" className="eyebrow link-underline">← Back to projects</Link>
      <p className="eyebrow mt-10">{project.category}</p>
      <h1 className="mt-4 text-hero font-semibold leading-[0.95]">{project.title}</h1>
      <MediaImage src={project.media.cover} alt={`${project.title} cover`} label={project.title} priority className="mt-12 aspect-[16/9] w-full rounded-media" />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-title font-semibold">Overview</h2>
          <p className="mt-4 text-lead leading-relaxed text-muted-foreground">{project.description}</p>
          <h2 className="mt-12 text-title font-semibold">My role</h2>
          <ul className="mt-4 space-y-2">{project.responsibilities.map((r) => <li key={r}>— {r}</li>)}</ul>
        </div>
        <aside className="space-y-6 md:col-span-4 md:col-start-9">
          <ul className="flex flex-wrap gap-2">{project.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          {links.map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noreferrer" className="btn-primary">
              {k === "playStore" ? "Google Play" : k === "live" ? "Visit site" : k} ↗
            </a>
          ))}
        </aside>
      </div>
      {previous && next && (
        <nav className="mt-20 flex justify-between border-t border-border pt-6 font-display">
          <Link to="/projects/$slug" params={{ slug: previous.slug }}>← {previous.title}</Link>
          <Link to="/projects/$slug" params={{ slug: next.slug }}>{next.title} →</Link>
        </nav>
      )}
    </article>
  );
}
