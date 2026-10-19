import { AnimatePresence, motion } from "motion/react";
import type { Skill, SkillCategory } from "@/types/portfolio";
import { TechIcon } from "@/components/common/TechIcon";

interface SkillDetailProps {
  skill: Skill | undefined;
  category: SkillCategory | undefined;
  relatedNames: string[];
  projectNames: string[];
}

export function SkillDetail({ skill, category, relatedNames, projectNames }: SkillDetailProps) {
  return (
    <div className="min-h-56 rounded-card border border-border bg-surface p-6 shadow-soft" aria-live="polite">
      <AnimatePresence mode="wait">
        {skill ? (
          <motion.div key={skill.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
                <TechIcon icon={skill.icon} name={skill.name} className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{skill.name}</p>
                <p className="eyebrow">{category?.label}</p>
              </div>
            </div>
            {skill.description && <p className="mt-5 leading-relaxed text-muted-foreground">{skill.description}</p>}
            {projectNames.length > 0 && (
              <p className="mt-4 text-sm"><span className="eyebrow mr-2">Used in</span>{projectNames.join(", ")}</p>
            )}
            {relatedNames.length > 0 && (
              <p className="mt-2 text-sm"><span className="eyebrow mr-2">Pairs with</span>{relatedNames.join(", ")}</p>
            )}
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="eyebrow">{category ? category.label : "Explore"}</p>
            <p className="mt-4 font-display text-xl font-medium leading-snug">
              {category ? category.description : "Pick a technology to see where I use it and what it connects to."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
