import { statSync } from "node:fs";
import { join } from "node:path";
import posts from "@/data/posts.json";

// RSS 2.0 feed for the blog (2026-12-09; asked for by Jackie Clendenen,
// Crackerjack Strategies, via Matt, to sync new articles into directory feeds).
// Generated at build from src/data/posts.json, so a new post appears here on
// the next deploy with no extra step. Served at /rss.xml; netlify.toml sets
// Content-Type: application/rss+xml for it.
//
// Item text comes only from each post's own title and description, which
// already follow the MGP verified-claims rules (no "park in 24 hours", no
// warranty years). Don't add marketing copy here.

export const dynamic = "force-static";

const SITE_URL = "https://mgpcoatings.solutions";
const FEED_URL = `${SITE_URL}/rss.xml`;

type Post = {
  slug: string;
  title: string;
  description: string;
  category?: string;
  datePublished: string;
  author?: string;
  image?: string;
};

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Dates in posts.json are YYYY-MM-DD. Pin them to noon UTC so no time zone
// shifts the day, then format RFC-822 (toUTCString gives "Wed, 02 Dec 2026 12:00:00 GMT").
function rfc822(date: string): string {
  return new Date(`${date}T12:00:00Z`).toUTCString();
}

function imageType(path: string): string {
  const ext = path.split(".").pop()?.toLowerCase();
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  return "image/jpeg";
}

function imageBytes(path: string): number {
  try {
    return statSync(join(process.cwd(), "public", path)).size;
  } catch {
    return 0;
  }
}

export function GET() {
  const items = [...(posts as Post[])].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished)
  );

  const newest = items[0]?.datePublished;

  const itemXml = items
    .map((p) => {
      const link = `${SITE_URL}/blog/${p.slug}/`;
      const img = p.image ? `${SITE_URL}${p.image}` : null;
      const type = p.image ? imageType(p.image) : "";
      const media = img
        ? `
      <enclosure url="${esc(img)}" length="${imageBytes(p.image!)}" type="${type}" />
      <media:content url="${esc(img)}" medium="image" type="${type}" />`
        : "";
      return `
    <item>
      <title>${esc(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${esc(p.description)}</description>
      <pubDate>${rfc822(p.datePublished)}</pubDate>${
        p.category ? `\n      <category>${esc(p.category)}</category>` : ""
      }${p.author ? `\n      <dc:creator>${esc(p.author)}</dc:creator>` : ""}${media}
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>MGP Coatings Blog</title>
    <link>${SITE_URL}/blog/</link>
    <description>Guides on garage floor, pool deck, patio, driveway and commercial floor coatings from MGP Coatings, San Luis Obispo County, California.</description>
    <language>en-us</language>
    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${
      newest ? `\n    <pubDate>${rfc822(newest)}</pubDate>` : ""
    }
    <image>
      <url>${SITE_URL}/images/mgp-logo.png</url>
      <title>MGP Coatings Blog</title>
      <link>${SITE_URL}/blog/</link>
    </image>${itemXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
