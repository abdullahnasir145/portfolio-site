import { createFileRoute } from "@tanstack/react-router";
import { isIndexable, robotsTxt, siteUrl } from "@/utils/seo";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(robotsTxt(siteUrl, isIndexable), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
