import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MediaImage } from "@/components/common/MediaImage";
import { getAdjacentProjects, getProjectBySlug } from "@/utils/content";
import { pageSeo, projectStructuredData } from "@/utils/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    return project
      ? pageSeo({
          title: `${project.title} — ${project.category} | Abdullah Nasir`,
          description: project.summary,
          path: `/projects/${project.slug}`,
          image: `/social/${project.slug}.png`,
          imageAlt: `${project.title} — ${project.subtitle ?? project.category}`,
          structuredData: projectStructuredData(project),
        })
      : pageSeo({
          title: "Project not found — Abdullah Nasir",
          description:
            "This project could not be found. Explore Abdullah Nasir’s web and mobile projects.",
          path: "/projects",
          noIndex: true,
        });
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const { previous, next } = getAdjacentProjects(project.slug);
  const fullWidthPreviews = project.id === "hataf-ai";
  const links = Object.entries(project.links).filter(([, v]) => v) as [string, string][];
  return (
    <article className="container-page section-space">
      <Link to="/projects" className="eyebrow link-underline">
        ← Back to projects
      </Link>
      <p className="eyebrow mt-10">{project.category}</p>
      <h1 className="mt-4 text-hero font-semibold leading-[0.95]">{project.title}</h1>
      <MediaImage
        src={project.media.cover}
        alt={`${project.title} cover`}
        label={project.title}
        priority
        className="mt-12 aspect-[16/9] w-full rounded-media"
      />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-title font-semibold">Overview</h2>
          <p className="mt-4 text-lead leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <h2 className="mt-12 text-title font-semibold">My role</h2>
          <ul className="mt-4 space-y-2">
            {project.responsibilities.map((r) => (
              <li key={r}>— {r}</li>
            ))}
          </ul>
        </div>
        <aside className="space-y-6 md:col-span-4 md:col-start-9">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          {links.map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noreferrer" className="btn-primary">
              {k === "playStore" ? "Google Play" : k === "live" ? "Visit site" : k} ↗
            </a>
          ))}
        </aside>
      </div>
      {(project.media.images.length > 0 || project.media.videos.length > 0) && (
        <section className="mt-16" aria-label={`${project.title} media`}>
          <h2 className="text-title font-semibold">Project preview</h2>
          <div
            className={`mt-6 grid gap-8 ${fullWidthPreviews ? "grid-cols-1" : "sm:grid-cols-2"}`}
          >
            {project.media.images.map((src, index) => (
              <figure key={src}>
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    fullWidthPreviews
                      ? "block overflow-hidden rounded-media border border-border bg-white shadow-sm"
                      : "grid place-items-center overflow-hidden rounded-media bg-muted/40 p-4 sm:p-6"
                  }
                  aria-label={`Open ${project.media.imageCaptions?.[index] ?? `${project.title} screenshot ${index + 1}`} full size`}
                >
                  <MediaImage
                    src={src}
                    alt={
                      project.media.imageCaptions?.[index] ??
                      `${project.title} screenshot ${index + 1}`
                    }
                    label={project.title}
                    className={
                      fullWidthPreviews
                        ? "block h-auto w-full !object-contain"
                        : "max-h-[42rem] w-full !object-contain"
                    }
                    sizes={
                      fullWidthPreviews
                        ? "(min-width: 1280px) 1216px, 100vw"
                        : "(min-width: 640px) 50vw, 100vw"
                    }
                  />
                </a>
                {project.media.imageCaptions?.[index] && (
                  <figcaption className="mt-3 font-display text-sm font-medium text-muted-foreground">
                    {project.media.imageCaptions[index]}
                  </figcaption>
                )}
              </figure>
            ))}
            {project.media.videos.map((video) => (
              <figure key={video.src} className="sm:col-span-2">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={video.poster}
                  aria-label={video.title ?? `${project.title} video`}
                  className="w-full rounded-media bg-muted"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.{" "}
                  <a href={video.src}>Download video</a>.
                </video>
                {video.title && (
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {video.title}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
      {previous && next && (
        <nav className="mt-20 flex justify-between border-t border-border pt-6 font-display">
          <Link to="/projects/$slug" params={{ slug: previous.slug }}>
            ← {previous.title}
          </Link>
          <Link to="/projects/$slug" params={{ slug: next.slug }}>
            {next.title} →
          </Link>
        </nav>
      )}
    </article>
  );
}
