import { lazy, Suspense, useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SkillDetail } from "@/components/skills/SkillDetail";
import { SkillExplorerMobile } from "@/components/skills/SkillExplorerMobile";
import { projectTitleById, skills } from "@/utils/content";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const SkillNetwork = lazy(() => import("@/components/skills/SkillNetwork"));

export function SkillsContainer() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [category, setCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const skill = skills.skills.find((s) => s.id === selected);
  const activeCat = skills.categories.find((c) => c.id === (skill?.category ?? category));
  const mobileCategory = category ?? skills.categories[0]?.id ?? "";

  const chooseCategory = (id: string | null) => {
    setCategory(id);
    setSelected(null);
  };
  const toggleSkill = (id: string) => setSelected((cur) => (cur === id ? null : id));

  const categories = isDesktop ? [{ id: null, label: "All" }, ...skills.categories] : skills.categories;
  const current = isDesktop ? category : mobileCategory;

  return (
    <section id="skills" className="section-space scroll-mt-20 bg-secondary/50">
      <div className="container-page">
        <SectionHeading
          index="03"
          label="Toolkit"
          title="A connected set of tools, not a list of logos."
          intro="Choose a group or a technology to see how the pieces fit together in my work."
        />

        <div role="tablist" aria-label="Skill categories" className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
          {categories.map((c) => (
            <button
              key={c.label}
              role="tab"
              type="button"
              aria-selected={current === c.id}
              onClick={() => chooseCategory(c.id)}
              className={`shrink-0 rounded-pill border px-4 py-2 font-display text-sm transition-colors ${
                current === c.id ? "border-foreground bg-ink text-on-ink" : "border-border-strong hover:border-primary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {isDesktop ? (
              <Suspense fallback={<div className="aspect-[1000/640] w-full animate-pulse rounded-card bg-secondary" />}>
                <SkillNetwork data={skills} activeCategory={category} selectedSkill={selected} onSelectSkill={toggleSkill} />
              </Suspense>
            ) : (
              <SkillExplorerMobile data={skills} activeCategory={mobileCategory} selectedSkill={selected} onSelectSkill={toggleSkill} />
            )}
          </div>
          <div className="lg:col-span-4 lg:self-center">
            <SkillDetail
              skill={skill}
              category={activeCat ?? (isDesktop ? undefined : skills.categories.find((c) => c.id === mobileCategory))}
              relatedNames={(skill?.related ?? []).map((id) => skills.skills.find((s) => s.id === id)?.name).filter((n): n is string => !!n)}
              projectNames={(skill?.projects ?? []).map(projectTitleById).filter((n): n is string => !!n)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
