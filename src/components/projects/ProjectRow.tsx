import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { MediaImage } from "@/components/common/MediaImage";

interface ProjectRowProps {
  project: Project;
  index: number;
}

/** Compact index-style row for the full projects list. */
export function ProjectRow({ project, index }: ProjectRowProps) {
  return (
    <li className="group border-b border-border">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[3rem_9rem_1fr_auto] sm:gap-8"
      >
        <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        <span className="hidden overflow-hidden rounded-lg sm:block">
          <MediaImage
            src={project.media.cover}
            alt=""
            label={project.title.charAt(0)}
            sizes="144px"
            className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105 [&_.eyebrow]:hidden [&_span]:text-2xl"
          />
        </span>
        <span>
          <span className="block font-display text-title font-semibold leading-tight transition-colors group-hover:text-primary">
            {project.title}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">{project.summary}</span>
        </span>
        <span className="flex items-center gap-4">
          <span className="eyebrow hidden lg:block">{project.category}</span>
          <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </li>
  );
}
