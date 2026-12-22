"use client";
import { usePathname } from "next/navigation";
import { PAGES, PRODUCTS, CANONICAL_ORIGIN, crumbName } from "@/config/seo";

// BreadcrumbList for every inner page, plus Product markup on product pages.
// Rendered into the static HTML (no extra request). All URLs use the main
// domain, matching the canonical tags.
export default function PageJsonLd() {
  const pathname = usePathname() || "/";
  const parts = pathname.split("/").filter(Boolean);
  // first segment is the internal brand segment, not part of the public URL
  if (parts[0] === "raspoly" || parts[0] === "interweave") parts.shift();
  const path = "/" + parts.join("/");
  const page = PAGES[path];
  if (!page || path === "/") return null;

  const url = `${CANONICAL_ORIGIN}${path}`;
  const product = PRODUCTS[path];

  const crumbs = [{ name: "Home", url: `${CANONICAL_ORIGIN}/` }];
  if (product) crumbs.push({ name: "Products", url: `${CANONICAL_ORIGIN}/products` });
  crumbs.push({ name: crumbName(path), url });

  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    },
  ];

  if (product) {
    const image = product.image.startsWith("http")
      ? product.image
      : `${CANONICAL_ORIGIN}/${product.image.replace(/^\//, "")}`;
    graph.push({
      "@type": "Product",
      "@id": `${url}#product`,
      name: crumbName(path),
      description: page.description,
      image,
      url,
      category: product.category,
      brand: { "@type": "Brand", name: "RAS Polytex" },
      manufacturer: { "@id": `${CANONICAL_ORIGIN}/#organization` },
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
