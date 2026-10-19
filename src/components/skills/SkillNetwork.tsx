import { motion } from "motion/react";
import { useMemo } from "react";
import type { SkillsData } from "@/types/portfolio";
import { layoutSkillNetwork } from "@/utils/skillLayout";
import { TechIcon } from "@/components/common/TechIcon";

interface SkillNetworkProps {
  data: SkillsData;
  activeCategory: string | null;
  selectedSkill: string | null;
  onSelectSkill: (id: string) => void;
}

/** Desktop network: category hubs with connected technology nodes. */
export default function SkillNetwork({ data, activeCategory, selectedSkill, onSelectSkill }: SkillNetworkProps) {
  const layout = useMemo(() => layoutSkillNetwork(data), [data]);
  const selected = data.skills.find((s) => s.id === selectedSkill);
  const relatedIds = new Set(selected ? [selected.id, ...selected.related] : []);

  const isLit = (id: string, category: string) => {
    if (selected) return relatedIds.has(id);
    if (activeCategory) return category === activeCategory;
    return true;
  };

  const links = data.skills.flatMap((s) =>
    s.related.filter((r) => r > s.id && layout.nodes[r]).map((r) => [s.id, r] as const),
  );

  return (
    <div className="relative aspect-[1000/640] w-full">
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="absolute inset-0 size-full" aria-hidden>
        {data.skills.map((s) => {
          const hub = layout.hubs[s.category];
          const n = layout.nodes[s.id];
          if (!hub || !n) return null;
          return (
            <line key={`h-${s.id}`} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y}
              className="stroke-border-strong transition-opacity duration-500"
              strokeWidth={1} opacity={isLit(s.id, s.category) ? 0.9 : 0.15} />
          );
        })}
        {links.map(([a, b]) => {
          const active = selectedSkill === a || selectedSkill === b;
          const A = layout.nodes[a];
          const B = layout.nodes[b];
          if (!A || !B) return null;
          return (
            <motion.path
              key={`${a}-${b}`}
              d={`M${A.x},${A.y} Q${(A.x + B.x) / 2 + 30},${(A.y + B.y) / 2 - 30} ${B.x},${B.y}`}
              fill="none"
              className={active ? "stroke-primary" : "stroke-border"}
              strokeWidth={active ? 1.6 : 1}
              strokeDasharray={active ? undefined : "3 5"}
              initial={false}
              animate={{ pathLength: active || !selectedSkill ? 1 : 0.0001, opacity: active ? 1 : selectedSkill ? 0 : 0.6 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}
        {data.categories.map((c) => {
          const hub = layout.hubs[c.id];
          if (!hub) return null;
          const lit = !activeCategory || activeCategory === c.id;
          return (
            <g key={c.id} opacity={lit ? 1 : 0.3} className="transition-opacity duration-500">
              <circle cx={hub.x} cy={hub.y} r={6} className="fill-primary" />
              <text x={hub.x} y={hub.y - 16} textAnchor="middle" className="fill-muted-foreground font-mono text-[13px] uppercase tracking-wider">
                {c.label}
              </text>
            </g>
          );
        })}
      </svg>

      {data.skills.map((s) => {
        const n = layout.nodes[s.id];
        if (!n) return null;
        const lit = isLit(s.id, s.category);
        const isSel = s.id === selectedSkill;
        return (
          <motion.button
            key={s.id}
            type="button"
            onClick={() => onSelectSkill(s.id)}
            aria-pressed={isSel}
            aria-label={s.name}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-pill border px-3 py-1.5 text-xs font-medium shadow-soft transition-colors duration-300 ${
              isSel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground hover:border-primary"
            }`}
            style={{ left: `${(n.x / layout.width) * 100}%`, top: `${(n.y / layout.height) * 100}%` }}
            animate={{ opacity: lit ? 1 : 0.28, scale: isSel ? 1.08 : lit ? 1 : 0.94 }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <TechIcon icon={s.icon} name={s.name} className="size-3.5" />
            <span className="whitespace-nowrap">{s.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
