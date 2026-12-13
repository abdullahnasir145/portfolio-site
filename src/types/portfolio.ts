export interface ProjectVideo {
  src: string;
  poster?: string;
  title?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  summary: string;
  description: string;
  featured: boolean;
  technologies: string[];
  responsibilities: string[];
  challenges?: string[];
  solutions?: string[];
  highlights?: string[];
  media: {
    cover: string | null;
    images: string[];
    imageCaptions?: string[];
    videos: ProjectVideo[];
  };
  links: {
    live?: string | null;
    github?: string | null;
    playStore?: string | null;
    appStore?: string | null;
  };
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon: string;
  related: string[];
  description?: string;
  projects?: string[];
}

export interface SkillsData {
  categories: SkillCategory[];
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string | null;
  highlights: string[];
  projects: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
}

export interface Profile {
  name: string;
  alternateName?: string;
  role: string;
  headline: string;
  intro: string;
  location: string;
  available: boolean;
  availabilityLabel: string;
  email: string;
  github: string;
  linkedin: string;
  about: string[];
  focus: { title: string; text: string }[];
  contactHeadline: string;
  siteUrl: string | null;
}

export interface NavItem {
  label: string;
  hash?: string;
  to?: string;
}

export type GalleryItem =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; poster?: string; title: string };
