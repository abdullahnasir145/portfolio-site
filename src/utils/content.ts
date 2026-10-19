import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import experienceData from "@/data/experience.json";
import educationData from "@/data/education.json";
import profileData from "@/data/profile.json";
import navigationData from "@/data/navigation.json";
import type {
  EducationItem,
  ExperienceItem,
  GalleryItem,
  NavItem,
  Profile,
  Project,
  SkillsData,
} from "@/types/portfolio";

export const projects = projectsData as Project[];
export const skills = skillsData as SkillsData;
export const experience = experienceData as ExperienceItem[];
export const education = educationData as EducationItem[];
export const profile = profileData as Profile;
export const navigation = navigationData as NavItem[];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1 || projects.length < 2) return { previous: null, next: null };
  return {
    previous: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

export function buildGallery(project: Project): GalleryItem[] {
  const images: GalleryItem[] = project.media.images.map((src, i) => ({
    kind: "image",
    src,
    alt: `${project.title} screenshot ${i + 1}`,
  }));
  const videos: GalleryItem[] = project.media.videos.map((v, i) => ({
    kind: "video",
    src: v.src,
    ...(v.poster ? { poster: v.poster } : {}),
    title: v.title ?? `${project.title} demo ${i + 1}`,
  }));
  return [...images, ...videos];
}

export function projectTitleById(id: string): string | undefined {
  return projects.find((p) => p.id === id)?.title;
}
