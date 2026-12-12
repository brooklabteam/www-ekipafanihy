// Jekyll's feed.xml: the RSS feed. This site has no posts, so the channel is empty (as before).
import { site } from "../site.mjs";

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
\t<title>${site.title}</title>
\t<description>${site.description}</description>
\t<link>${site.url}</link>
\t<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
\t
  </channel>
</rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
