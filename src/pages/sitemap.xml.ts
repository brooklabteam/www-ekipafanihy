// Same URL and shape as jekyll-sitemap's /sitemap.xml (@astrojs/sitemap would emit /sitemap-index.xml).
import { site, pageUrl } from "../site.mjs";

export function GET() {
  const files = Object.keys(import.meta.glob("./*.md")); // every Markdown page; the 404 page is not one
  // Sorted by source file name, like jekyll-sitemap (index-mg.md sorts before index.md).
  const urls = files
    .sort()
    .map((f) => pageUrl("/" + f.replace("./", "").replace(/\.md$/, "")));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url>\n<loc>${site.url}${u}</loc>\n</url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
