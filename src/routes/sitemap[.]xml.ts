import { createFileRoute } from "@tanstack/react-router";
import { siteUrl, sitemapXml } from "@/utils/seo";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        siteUrl
          ? new Response(sitemapXml(siteUrl), {
              headers: {
                "Content-Type": "application/xml; charset=utf-8",
                "Cache-Control": "public, max-age=3600",
              },
            })
          : new Response("Set VITE_SITE_URL to the production domain to enable the sitemap.", {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "X-Robots-Tag": "noindex",
                "Cache-Control": "no-store",
              },
            }),
    },
  },
});
