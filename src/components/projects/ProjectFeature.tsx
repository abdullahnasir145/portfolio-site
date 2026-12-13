import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { MediaImage } from "@/components/common/MediaImage";
import { Reveal } from "@/components/common/Reveal";

interface ProjectFeatureProps {
  project: Project;
  index: number;
  reversed?: boolean;
}

/** Large editorial project block used in Selected Work. */
export function ProjectFeature({ project, index, reversed }: ProjectFeatureProps) {
  return (
    <Reveal>
      <article className="group grid items-end gap-8 md:grid-cols-12">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className={`relative block overflow-hidden rounded-media md:col-span-8 ${reversed ? "md:order-2 md:col-start-5" : ""}`}
          aria-label={`Open ${project.title} case study`}
        >
          <MediaImage
            src={project.media.cover}
            alt={`${project.title} cover`}
            label={project.title}
            sizes="(min-width: 768px) 66vw, 100vw"
            className="aspect-[16/10] w-full transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
        </Link>
        <div className={`md:col-span-4 ${reversed ? "md:order-1" : ""}`}>
          <p className="font-mono text-xs text-primary">({String(index + 1).padStart(2, "0")})</p>
          <p className="eyebrow mt-3">{project.category}</p>
          <h3 className="mt-3 text-title font-semibold leading-tight">
            <Link to="/projects/$slug" params={{ slug: project.slug }} className="link-underline">
              {project.title}
            </Link>
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="mt-6 inline-flex items-center gap-2 font-display text-sm font-medium text-primary"
          >
            Read case study{" "}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
