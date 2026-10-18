import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  intro?: string;
}

export function SectionHeading({ index, label, title, intro }: SectionHeadingProps) {
  return (
    <Reveal className="grid gap-6 border-t border-border-strong pt-6 md:grid-cols-12">
      <p className="eyebrow md:col-span-3">
        <span className="text-primary">{index}</span> / {label}
      </p>
      <div className="md:col-span-9">
        <h2 className="max-w-[18ch] text-display font-semibold leading-[1.02]">{title}</h2>
        {intro && <p className="mt-5 max-w-[58ch] text-lead text-muted-foreground">{intro}</p>}
      </div>
    </Reveal>
  );
}
