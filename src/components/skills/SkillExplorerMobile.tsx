import { AnimatePresence, motion } from "motion/react";
import type { SkillsData } from "@/types/portfolio";
import { TechIcon } from "@/components/common/TechIcon";

interface SkillExplorerMobileProps {
  data: SkillsData;
  activeCategory: string;
  selectedSkill: string | null;
  onSelectSkill: (id: string) => void;
}

export function SkillExplorerMobile({ data, activeCategory, selectedSkill, onSelectSkill }: SkillExplorerMobileProps) {
  const members = data.skills.filter((s) => s.category === activeCategory);
  return (
    <AnimatePresence mode="wait">
      <motion.ul
        key={activeCategory}
        className="grid grid-cols-2 gap-3"
        initial="hidden"
        animate="show"
        exit="hidden"
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      >
        {members.map((s) => (
          <motion.li key={s.id} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
            <button
              type="button"
              onClick={() => onSelectSkill(s.id)}
              aria-pressed={s.id === selectedSkill}
              className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                s.id === selectedSkill ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface"
              }`}
            >
              <TechIcon icon={s.icon} name={s.name} className="size-4 shrink-0" />
              {s.name}
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </AnimatePresence>
  );
}
