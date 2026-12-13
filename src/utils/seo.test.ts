import { describe, expect, it, vi } from "vitest";
import { normalizeSiteUrl, pagePaths, robotsTxt, serializeJsonLd, sitemapXml } from "./seo";

describe("SEO URL and crawler rules", () => {
  it("normalizes a Vercel domain and rejects local or malformed production URLs", () => {
    expect(normalizeSiteUrl("portfolio.vercel.app")).toBe("https://portfolio.vercel.app");
    expect(normalizeSiteUrl(" https://portfolio.example/ ")).toBe("https://portfolio.example");
    for (const value of [
      null,
      "",
      "http://localhost:8080",
      "https://user:pass@example.com",
      "https://example.com/path",
      "javascript:alert(1)",
    ]) {
      expect(normalizeSiteUrl(value)).toBeUndefined();
    }
  });

  it("includes every public content page exactly once in the sitemap", () => {
    const xml = new DOMParser().parseFromString(
      sitemapXml("https://portfolio.example"),
      "application/xml",
    );
    expect(xml.querySelector("parsererror")).toBeNull();
    const urls = Array.from(xml.querySelectorAll("loc"), (node) => node.textContent);
    expect(urls).toHaveLength(6);
    expect(new Set(urls).size).toBe(6);
    expect(urls).toContain("https://portfolio.example/projects/hataf-ai");
    expect(urls).not.toContain("https://portfolio.example/robots.txt");
    expect(pagePaths).not.toContain("/sitemap.xml");
  });

  it("publishes the production sitemap while keeping unconfigured previews out of search", () => {
    expect(robotsTxt("https://portfolio.example", true)).toContain(
      "Sitemap: https://portfolio.example/sitemap.xml",
    );
    expect(robotsTxt(undefined, true)).toBe("User-agent: *\nDisallow: /\n");
    expect(robotsTxt("https://portfolio.example", false)).toContain("Disallow: /");
  });

  it("escapes script closing tags without corrupting JSON-LD data", () => {
    const data = { name: "</script><script>alert(1)</script>" };
    const serialized = serializeJsonLd(data);
    expect(serialized).not.toContain("</script>");
    expect(JSON.parse(serialized)).toEqual(data);
  });

  it("builds canonical, social and structured metadata from the production URL", async () => {
    vi.stubEnv("VITE_SITE_URL", "https://portfolio.example");
    vi.stubEnv("VITE_VERCEL_ENV", "production");
    vi.stubEnv("PROD", true);
    vi.resetModules();
    try {
      const { homeStructuredData, pageSeo, projectStructuredData } = await import("./seo");
      const { projects } = await import("./content");
      const project = projects[0]!;
      const head = pageSeo({
        title: "Hataf AI",
        description: project.summary,
        path: "/projects/hataf-ai",
        image: "/social/hataf-ai.png",
        structuredData: projectStructuredData(project),
      });
      expect(head.links).toEqual([
        { rel: "canonical", href: "https://portfolio.example/projects/hataf-ai" },
      ]);
      expect(head.meta).toContainEqual({
        property: "og:image",
        content: "https://portfolio.example/social/hataf-ai.png",
      });
      expect(head.meta).toContainEqual({
        name: "robots",
        content: "index, follow, max-image-preview:large",
      });
      const schema = JSON.parse(head.scripts[0]!.children);
      expect(schema["@graph"][0].author.name).toBe("Abdullah Nasir");
      expect(schema["@graph"][1].itemListElement).toHaveLength(3);
      const home = homeStructuredData();
      const person = home["@graph"].find((entity) => entity["@type"] === "Person");
      const website = home["@graph"].find((entity) => entity["@type"] === "WebSite");
      expect(person).toMatchObject({
        name: "Abdullah Nasir",
        alternateName: "Abdullah",
        jobTitle: "Software Engineer",
      });
      expect(website).toMatchObject({
        name: "Abdullah Nasir",
        alternateName: ["Abdullah"],
        url: "https://portfolio.example/",
      });
      const missing = pageSeo({
        title: "Not found",
        description: "Missing",
        path: "/projects",
        noIndex: true,
      });
      expect(missing.links).toEqual([]);
      expect(missing.scripts).toEqual([]);
      expect(missing.meta).toContainEqual({ name: "robots", content: "noindex, follow" });
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });

  it("marks a Vercel preview noindex even with a valid production domain", async () => {
    vi.stubEnv("VITE_SITE_URL", "https://portfolio.example");
    vi.stubEnv("VITE_VERCEL_ENV", "preview");
    vi.stubEnv("PROD", true);
    vi.resetModules();
    try {
      const { isIndexable } = await import("./seo");
      expect(isIndexable).toBe(false);
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});
