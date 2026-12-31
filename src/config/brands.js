// Central brand registry. Add a new entry + host mapping to add another domain.
//
// logo:    path to the header/footer logo image. Set to null to render NO logo
//          image at all (a text mark is shown instead where one is needed).
// favicon: browser tab icon. Set to null to emit no <link rel="icon"> tag.

export const BRANDS = {
  raspoly: {
    key: "raspoly",
    name: "RAS Polytex Pvt. Ltd.",
    shortName: "RAS Polytex",
    companyName: "RAS Polytex",
    legalName: "RAS Polytex PVT LTD",
    tagline: "An ISO 9001, 14001, 22000 Company",
    since: "SINCE 1983",
    logo: "/assets/images/logo/logo-v2.png",
    favicon: "/assets/images/logo/logo-v2.png",
    domain: "https://www.raspoly.com",
    ogImage: "/assets/images/banner/og-raspoly.jpg",
  },
  interweave: {
    key: "interweave",
    name: "Interweave Polytex",
    shortName: "Interweave",
    companyName: "Interweave Polytex",
    legalName: "Interweave Polytex",
    tagline: "An ISO 9001, 14001, 22000 Company",
    since: "SINCE 1983",
    // No RAS mark on this domain. When the Interweave logo file is ready,
    // drop it in /public/assets/images/logo/ and set both paths below.
    logo: null,
    favicon: null,
    domain: "https://www.interweavepolytex.com",
    ogImage: "/assets/images/banner/og-interweave.jpg",
  },
};

// hostname (lowercase, no port) -> brand key
const HOST_MAP = {
  "interweavepolytex.com": "interweave",
  "www.interweavepolytex.com": "interweave",
};

export const DEFAULT_BRAND = BRANDS.raspoly;

export const BRAND_KEYS = Object.keys(BRANDS);

// Used by middleware: which brand segment should this host be served from?
export function getBrandKeyFromHost(host) {
  if (!host) return DEFAULT_BRAND.key;
  const hostname = host.toLowerCase().split(":")[0].trim();
  return HOST_MAP[hostname] || DEFAULT_BRAND.key;
}

export function getBrandFromHost(host) {
  return BRANDS[getBrandKeyFromHost(host)];
}

// Used by pages/layouts: params.brand comes from the middleware rewrite.
export function getBrandByKey(key) {
  return BRANDS[key] || DEFAULT_BRAND;
}
