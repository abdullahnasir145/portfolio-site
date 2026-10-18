import {
  siExpo,
  siFigma,
  siGit,
  siGithub,
  siGoogle,
  siJavascript,
  siJsonwebtokens,
  siPostgresql,
  siReact,
  siSupabase,
  siTailwindcss,
  siTanstack,
  siTypescript,
  siVite,
} from "simple-icons";

/** Maps skill icon identifiers to official SVG paths. Missing ids fall back to a monogram. */
export const TECH_ICON_PATHS: Record<string, string> = {
  react: siReact.path,
  expo: siExpo.path,
  typescript: siTypescript.path,
  javascript: siJavascript.path,
  tailwindcss: siTailwindcss.path,
  vite: siVite.path,
  tanstack: siTanstack.path,
  supabase: siSupabase.path,
  postgresql: siPostgresql.path,
  jsonwebtokens: siJsonwebtokens.path,
  google: siGoogle.path,
  git: siGit.path,
  github: siGithub.path,
  figma: siFigma.path,
};
