# Hataf Career Compass

You have topublic/media/projects/

  hataf-ai/

    cover.webp

    dashboard.webp

    cv-builder.webp

    demo.mp4

    demo-poster.webp

  storezal/

    cover.webp

    analytics.webp

    merchant-app.webp

    demo.mp4

  tazakkur/

    cover.webp

    home.webp

    quran.webp

  guftaar/

    cover.webp

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b9dbdf6c-8e0f-44eb-b7ba-1e2e0d0bc555).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Search and social sharing

The [20-day personal SEO plan](SEO-20-DAY-PLAN.md) covers favicon and site-name
updates, software-engineer branding, public profiles, case studies and measurement.

Page titles, descriptions, canonical URLs, Open Graph/Twitter cards, and JSON-LD
are rendered on the server. The profile, project collection, and individual
projects have distinct metadata. Social cards live in `public/social/`.

On Vercel, the production origin is read from `VERCEL_PROJECT_PRODUCTION_URL`.
To choose a custom domain, or use another host, set `VITE_SITE_URL` to the full
HTTPS origin in the build environment and redeploy. `.env.example` lists the
available settings. Do not use a temporary preview URL as `VITE_SITE_URL`.

Local development, Vercel previews, and builds without a public origin are
`noindex`. `/robots.txt` allows production crawlers and advertises `/sitemap.xml`;
the sitemap lists the home page, projects index, and every project in the data.
Until a public origin is configured, the sitemap returns 503 instead of invalid
or placeholder URLs. The fallback for unknown pages remains `noindex`.

After deployment, check the production `/robots.txt` and `/sitemap.xml`, verify
ownership in Google Search Console and Bing Webmaster Tools, then submit the
sitemap. Optional HTML verification tokens can be set with
`VITE_GOOGLE_SITE_VERIFICATION` and `VITE_BING_SITE_VERIFICATION`, followed by a
redeploy. Search engine indexing depends on those services.

To regenerate the social images after changing project content, run
`python3 scripts/generate-social-images.py` with Pillow installed. The generator
uses the system DejaVu Sans fonts and the existing project covers.
