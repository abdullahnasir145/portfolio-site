import { TECH_ICON_PATHS } from "@/utils/media/techIcons";

interface TechIconProps {
  icon: string;
  name: string;
  className?: string;
}

export function TechIcon({ icon, name, className = "size-5" }: TechIconProps) {
  const path = TECH_ICON_PATHS[icon];
  if (!path) {
    return (
      <span aria-hidden className={`${className} inline-grid place-items-center font-mono text-[0.6rem] font-semibold`}>
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d={path} />
    </svg>
  );
}
