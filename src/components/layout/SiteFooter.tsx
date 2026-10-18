import { ArrowUp } from "lucide-react";
import { TechIcon } from "@/components/common/TechIcon";

interface SiteFooterProps {
  name: string;
  github: string;
  linkedin: string;
}

export function SiteFooter({ name, github, linkedin }: SiteFooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{name}</p>
          <p className="mt-1 text-sm text-muted-foreground">Thanks for scrolling this far. Let's make something good.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={github} target="_blank" rel="noreferrer" className="chip gap-2 hover:text-foreground">
            <TechIcon icon="github" name="GitHub" className="size-3.5" /> GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" className="chip hover:text-foreground">
            LinkedIn
          </a>
          <a href="#top" className="chip gap-2 hover:text-foreground">
            <ArrowUp className="size-3.5" /> Back to top
          </a>
        </div>
      </div>
      <div className="container-page pb-8">
        <p className="eyebrow">© {year} {name}</p>
      </div>
    </footer>
  );
}
