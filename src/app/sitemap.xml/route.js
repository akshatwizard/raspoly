import { getBrandFromHost } from "@/config/brands";
import { PAGES, CANONICAL_ORIGIN } from "@/config/seo";

export const dynamic = "force-dynamic";

// Priority by section, so the important pages are hinted first.
function priority(path) {
  if (path === "/") return "1.0";
  if (["/products", "/fibc", "/ppws", "/recycle-bags", "/contact"].includes(path)) return "0.9";
  return "0.7";
}

export function GET(request) {
  const brand = getBrandFromHost(request.headers.get("host"));
  if (brand.key !== "raspoly") {
    return new Response("Not found", { status: 404 });
  }
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(PAGES)
    .map(
      (path) =>
        `  <url>\n    <loc>${CANONICAL_ORIGIN}${path === "/" ? "/" : path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(path)}</priority>\n  </url>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
