import { Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { education, experience, projects } from "@/utils/content";
import { formatRange } from "@/utils/formatting/date";

export function ExperienceContainer() {
  return (
    <section id="experience" className="section-space container-page scroll-mt-20">
      <SectionHeading index="04" label="Experience" title="Where I've been building." />
      <ol className="mt-14">
        {experience.map((job, i) => (
          <li key={job.id} className="border-b border-border py-10 first:pt-0">
            <Reveal delay={i * 0.05} className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-primary">{formatRange(job.start, job.end)}</p>
                {!job.end && <p className="eyebrow mt-2 !text-accent">Current</p>}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-title font-semibold leading-tight">{job.company}</h3>
                <p className="mt-1 text-muted-foreground">{job.role}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.projects.map((id) => {
                    const p = projects.find((x) => x.id === id);
                    return p ? (
                      <Link key={id} to="/projects/$slug" params={{ slug: p.slug }} className="chip hover:border-primary hover:text-primary">
                        {p.title} ↗
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
              <ul className="space-y-2 md:col-span-5">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <div id="education" className="mt-24 grid gap-6 md:grid-cols-12">
        <p className="eyebrow md:col-span-3"><span className="text-primary">05</span> / Education</p>
        <ul className="grid gap-4 sm:grid-cols-2 md:col-span-9">
          {education.map((e) => (
            <li key={e.id} className="rounded-card border border-border bg-surface p-6">
              <p className="font-mono text-xs text-primary">{e.period}</p>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{e.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.institution}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
