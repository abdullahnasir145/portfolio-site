import type { SkillsData } from "@/types/portfolio";

export interface NodePosition {
  x: number;
  y: number;
}

/**
 * Deterministic layout: category hubs sit on an ellipse, their skills fan out
 * around each hub. Coordinates are in a 1000x640 viewBox.
 */
export function layoutSkillNetwork(data: SkillsData) {
  const W = 1000;
  const H = 640;
  const cx = W / 2;
  const cy = H / 2;
  const hubs: Record<string, NodePosition> = {};
  const nodes: Record<string, NodePosition> = {};

  data.categories.forEach((cat, i) => {
    const angle = (i / data.categories.length) * Math.PI * 2 - Math.PI / 2;
    const hub = { x: cx + Math.cos(angle) * 300, y: cy + Math.sin(angle) * 200 };
    hubs[cat.id] = hub;

    const members = data.skills.filter((s) => s.category === cat.id);
    members.forEach((skill, j) => {
      const spread = Math.PI * 0.9;
      const start = angle - spread / 2;
      const a = members.length === 1 ? angle : start + (j / (members.length - 1)) * spread;
      const r = 92 + (j % 2) * 26;
      nodes[skill.id] = {
        x: Math.min(W - 40, Math.max(40, hub.x + Math.cos(a) * r)),
        y: Math.min(H - 30, Math.max(30, hub.y + Math.sin(a) * r)),
      };
    });
  });

  return { width: W, height: H, hubs, nodes };
}
