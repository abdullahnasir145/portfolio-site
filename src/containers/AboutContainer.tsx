import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { profile } from "@/utils/content";

export function AboutContainer() {
  return (
    <section id="about" className="section-space container-page scroll-mt-20">
      <SectionHeading index="01" label="About" title="Hi, I'm Abdullah — I build for screens big and small." />
      <div className="mt-14 grid gap-14 md:grid-cols-12">
        <Reveal className="space-y-6 md:col-span-6 md:col-start-4">
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lead leading-relaxed" : "leading-relaxed text-muted-foreground"}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-3">
          <p className="eyebrow">{profile.location}</p>
        </Reveal>
      </div>
      <ul className="mt-16 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {profile.focus.map((f, i) => (
          <li key={f.title} className="bg-background p-6 transition-colors duration-300 hover:bg-surface">
            <Reveal delay={i * 0.06}>
              <p className="font-mono text-xs text-primary">0{i + 1}</p>
              <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
