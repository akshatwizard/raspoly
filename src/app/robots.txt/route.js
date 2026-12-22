import { getBrandFromHost } from "@/config/brands";
import { CANONICAL_ORIGIN } from "@/config/seo";

// Served per domain (the middleware skips file-like paths, so the host is read here).
export const dynamic = "force-dynamic";

export function GET(request) {
  const brand = getBrandFromHost(request.headers.get("host"));
  const lines = ["User-agent: *", "Allow: /", "Disallow: /api/", ""];
  // Only the main domain publishes a sitemap. Other domains point their
  // canonical tags at raspoly.com, so their pages are not listed.
  if (brand.key === "raspoly") {
    lines.push(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`);
  }
  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
