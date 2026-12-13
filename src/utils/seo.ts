import { profile, projects } from "@/utils/content";
import type { Project } from "@/types/portfolio";

export function normalizeSiteUrl(value: string | null | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.includes("://") ? value.trim() : `https://${value.trim()}`);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"].includes(url.hostname) ||
      url.hostname.endsWith(".localhost") ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export const siteUrl = normalizeSiteUrl(
  import.meta.env["VITE_SITE_URL"] ||
    profile.siteUrl ||
    import.meta.env["VITE_VERCEL_PRODUCTION_URL"],
);
export const siteDescription =
  "Abdullah Nasir is a software engineer in Pakistan specializing in React, React Native, Expo and TypeScript. Explore his web and mobile projects.";
const deployment = import.meta.env["VITE_VERCEL_ENV"];
export const isIndexable =
  Boolean(siteUrl) && import.meta.env.PROD && (!deployment || deployment === "production");
export const pagePaths = [
  "/",
  "/projects",
  ...projects.map((project) => `/projects/${project.slug}`),
];

export function absoluteUrl(path: string, origin = siteUrl): string | undefined {
  return origin ? new URL(path, `${origin}/`).href : undefined;
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

export function pageSeo({
  title,
  description,
  path,
  image = "/social/portfolio.png",
  imageAlt = "Abdullah Nasir — Software Engineer",
  noIndex = false,
  structuredData,
}: PageSeo) {
  const canonical = absoluteUrl(path);
  const socialImage = absoluteUrl(image);
  const index = isIndexable && !noIndex;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "robots",
        content: index ? "index, follow, max-image-preview:large" : "noindex, follow",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: profile.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(canonical && !noIndex ? [{ property: "og:url", content: canonical }] : []),
      ...(socialImage
        ? [
            { property: "og:image", content: socialImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:type", content: "image/png" },
            { property: "og:image:alt", content: imageAlt },
            { name: "twitter:image", content: socialImage },
            { name: "twitter:image:alt", content: imageAlt },
          ]
        : []),
    ],
    links: canonical && !noIndex ? [{ rel: "canonical", href: canonical }] : [],
    scripts:
      structuredData && siteUrl && !noIndex
        ? [{ type: "application/ld+json", children: serializeJsonLd(structuredData) }]
        : [],
  };
}

function person() {
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    ...(profile.alternateName ? { alternateName: profile.alternateName } : {}),
    url: absoluteUrl("/"),
    jobTitle: profile.role,
    description: profile.intro,
    email: profile.email,
    homeLocation: { "@type": "Country", name: "Pakistan" },
    knowsAbout: [
      "Software engineering",
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "Frontend development",
      "Mobile application development",
    ],
    sameAs: [profile.github, profile.linkedin],
  };
}

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(),
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: absoluteUrl("/"),
        name: profile.name,
        ...(profile.alternateName ? { alternateName: [profile.alternateName] } : {}),
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: absoluteUrl("/"),
        name: `${profile.name} — ${profile.role}`,
        description: siteDescription,
        mainEntity: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
    ],
  };
}

export function projectsStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Projects by ${profile.name}`,
    url: absoluteUrl("/projects"),
    author: person(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: absoluteUrl(`/projects/${project.slug}`),
      })),
    },
  };
}

export function projectStructuredData(project: Project) {
  const path = `/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": absoluteUrl(`${path}#project`),
        name: project.title,
        description: project.description,
        url: absoluteUrl(path),
        image: absoluteUrl(`/social/${project.slug}.png`),
        author: person(),
        keywords: project.technologies.join(", "),
        ...(project.links.live
          ? {
              about: {
                "@type": "SoftwareApplication",
                name: project.title,
                url: project.links.live,
                applicationCategory: project.category,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
          { "@type": "ListItem", position: 3, name: project.title, item: absoluteUrl(path) },
        ],
      },
    ],
  };
}

export function sitemapXml(origin: string) {
  const escape = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagePaths.map((path) => `  <url><loc>${escape(absoluteUrl(path, origin)!)}</loc></url>`).join("\n")}\n</urlset>\n`;
}

export function robotsTxt(origin: string | undefined, indexable: boolean) {
  return indexable && origin
    ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n";
}
