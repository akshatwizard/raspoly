import { getBrand } from "@/config/getBrand";

// Per-page SEO copy. Key = path on the site. Titles get " | <brand>" appended.
// Descriptions use only facts already published on the site.
// To change a page's title/description, edit it here.

export const PAGES = {
  "/": {
    title: "PP Woven Bags, FIBC and Fabrics Manufacturer",
    description:
      "ISO 9001, 14001 and 22000 certified manufacturer of PP woven bags, FIBC jumbo bags, fabrics and yarn since 1983, with recycled-content options.",
  },
  "/about-us": {
    title: "About Us: Packaging Manufacturer Since 1983",
    description:
      "From one stitching machine in 1983 to integrated polypropylene packaging: the RAS Group story, our recycling work and our solar-powered production.",
  },
  "/what-we-do": {
    title: "What We Do: Flexible Packaging Manufacturing",
    description:
      "FIBC, PP woven bags, fabrics, BOPP packaging, yarns and geotextiles: see how RAS Polytex's integrated manufacturing delivers customised flexible packaging.",
  },
  "/why-choose-ras-polytex": {
    title: "Why Choose RAS Polytex",
    description:
      "Manufacturing since 1983, over one million sq. ft. of infrastructure, 40,000+ metric tons of annual capacity and four locations in India: why customers choose RAS Polytex.",
  },
  "/our-vision": {
    title: "Our Vision",
    description:
      "Our vision for flexible packaging: innovation, sustainability, global reach and positive impact on people and society.",
  },
  "/our-mission": {
    title: "Our Mission",
    description:
      "Delivering quality, inspiring innovation and building trust: the commitments behind every RAS Polytex packaging product.",
  },
  "/history": {
    title: "Company History",
    description:
      "Our journey from 1983 to today: how RAS Group grew from jute bags into polypropylene woven packaging, fabrics and recycled products.",
  },
  "/industry": {
    title: "Industries We Serve",
    description:
      "Polypropylene woven bags for agricultural packaging and other industries: see how RAS Polytex packaging serves each sector.",
  },
  "/products": {
    title: "Our Products",
    description:
      "FIBC bulk bags, PP woven bags, PP fabric, yarn, masterbatches and technical textiles: browse the full RAS Polytex product range.",
  },
  "/certification": {
    title: "Certifications: ISO 9001, 14001, 22000",
    description:
      "View our quality, environment and food-safety certificates, export recognitions and awards.",
  },
  "/csr": {
    title: "Corporate Social Responsibility",
    description:
      "Education support, tree planting with Little Leaf volunteers and other community work by RAS Polytex.",
  },
  "/sustanibility": {
    title: "Sustainability: Solar Power and Rainwater Harvesting",
    description:
      "How we run on solar energy, harvest rainwater and recycle polypropylene to reduce the footprint of packaging.",
  },
  "/product-policy": {
    title: "Our Policies: Quality, Safety, Environment",
    description:
      "Product Safety & Quality Policy, plus downloadable Quality, Product Safety & Quality, Food Safety & Quality and Environment policy documents.",
  },
  "/contact": {
    title: "Contact Us: Varanasi Office and Works",
    description:
      "Phone, WhatsApp, email and addresses for our Varanasi office and Ramnagar works. Send an enquiry for FIBC, PP woven bags and fabrics.",
  },

  // ---- Big bags (FIBC) ----
  "/fibc": {
    title: "FIBC Jumbo Bag Manufacturer in India",
    description:
      "Flexible intermediate bulk containers for powders, grains, minerals and chemicals, with filling, discharge and lifting loop options. Request a quote.",
  },
  "/types-bags": {
    title: "Type B, C and D FIBC Bags: Anti-Static Bulk Bags",
    description:
      "Type B, C and D FIBC bulk bags with electrostatic protection for dry, combustible materials: brush discharge protection, groundable and dissipative bags.",
  },
  "/baffle-bags": {
    title: "Baffle FIBC Bags",
    description:
      "Baffle FIBC bags in circular woven polypropylene fabric made from 100% virgin polymer.",
  },
  "/circular-bags": {
    title: "Circular / Tubular FIBC Bags",
    description:
      "Cross-corner circular FIBC bags made from tubular woven polypropylene for bulk powders, granules and agricultural products.",
  },
  "/conical-bags": {
    title: "Conical FIBC Bags",
    description:
      "Conical bulk bags designed for the efficient discharge of sticky or hard-to-flow materials.",
  },
  "/flexi-bags": {
    title: "Flexibags (Flexitanks)",
    description:
      "Flexibags (flexitanks): large, flexible, collapsible containers used for the bulk transportation of liquids.",
  },
  "/food-grade-bags": {
    title: "Food-Grade Bags",
    description:
      "Food-grade packaging bags made to store and transport food items safely, produced under our ISO 22000 food-safety system.",
  },
  "/four-panel-bags": {
    title: "Four-Panel FIBC Bags",
    description:
      "Four-panel FIBC bulk bags for transporting and storing loose and granular materials.",
  },
  "/loop-bags": {
    title: "Single Loop and Two Loop FIBC Bags",
    description:
      "One and two loop FIBC bags: a cost-effective, easy-to-handle container for agriculture, fertilizer and other bulk goods.",
  },
  "/tunnel-bags": {
    title: "Tunnel Lift FIBC Bags",
    description:
      "Tunnel lift bulk bags with two continuous tunnels, designed for handling with forklift trucks.",
  },
  "/u-panel-bags": {
    title: "U-Panel FIBC Bags",
    description:
      "U-panel FIBC bags with a U-shaped body panel and side-seam loops for strong, stable bulk packaging.",
  },
  "/un-bags": {
    title: "UN FIBC Bags for Hazardous Goods",
    description:
      "UN FIBC bags designed for transporting products classified as hazardous materials by the United Nations.",
  },
  "/ventilated-bags": {
    title: "Ventilated FIBC Bags",
    description:
      "Ventilated FIBC bulk bags designed with air vents built into the bag.",
  },

  // ---- Small bags ----
  "/ppws": {
    title: "PP Woven Bags and Sacks Manufacturer",
    description:
      "PP woven bags made by weaving polypropylene tapes into strong fabric, with custom sizes, printing and lamination options.",
  },
  "/bopp": {
    title: "BOPP Printed Laminated Bags",
    description:
      "BOPP laminated bags: cost-effective, eco-friendly packaging with high-quality multicolour printing on woven polypropylene.",
  },
  "/laminated-unlaminated": {
    title: "Laminated and Unlaminated PP Bags",
    description:
      "Laminated and unlaminated polypropylene woven bags for durability, visual appeal and versatility across products.",
  },
  "/adstar": {
    title: "Block Bottom Bags",
    description:
      "Square-bottom (block bottom) bags: an ideal base for upright display, combining the advantages of traditional bag styles.",
  },
  "/pinch": {
    title: "Pinch Bottom Bags",
    description:
      "Pinch bottom bags for dry bulk goods such as pet food, feed, seed and fertilizer.",
  },
  "/leno": {
    title: "Leno Bags",
    description:
      "Leno bags use a weaving technique where warp tapes twist around weft tapes, locking each weft securely in place.",
  },
  "/cargo-bags": {
    title: "Cargo Bags",
    description:
      "Versatile, durable cargo bags for transporting a variety of goods, especially larger items.",
  },
  "/garden-bags": {
    title: "Garden Bags",
    description:
      "Garden bags designed for gardening tasks, with convenience and organization for tools and materials.",
  },
  "/shopping-bags": {
    title: "Shopping Bags",
    description:
      "Large shopping bags designed to carry items purchased in stores or markets.",
  },
  "/insect-bags": {
    title: "Insect Repellent Bags",
    description:
      "Insect repellent bags designed to keep insects away from stored items, particularly food products.",
  },
  "/flame-bags": {
    title: "Flame Retardant Bags",
    description:
      "Flame retardant bags designed to resist ignition and slow the spread of fire.",
  },
  "/asbestos-bags": {
    title: "Asbestos Bags",
    description:
      "Specialised containers designed to safely store, transport and handle asbestos materials.",
  },
  "/dunnage-bags": {
    title: "Dunnage Bags",
    description:
      "Inflatable dunnage bags that fill voids and secure cargo, inflated quickly with an inflator on compressed air.",
  },
  "/webbings-handles": {
    title: "Webbings and Handles",
    description:
      "PP raffia and multifilament webbings and loops in standard widths, for bags and bulk packaging.",
  },
  "/bio-degradable-bags": {
    title: "Biodegradable PP Bags",
    description:
      "Eco-friendly biodegradable polypropylene bags from RAS Polytex, designed to reduce packaging waste.",
  },
  "/recycle-bags": {
    title: "100% Recycled PP Bags (Replast)",
    description:
      "Recycled polypropylene bags made through our own recycling process under the Replast brand, AENOR certified and PPWR ready.",
  },
  "/ppwr-compliance-bags": {
    title: "PPWR Compliant Bags: EU Regulation-Ready FIBC",
    description:
      "Polypropylene packaging aligned with the EU Packaging and Packaging Waste Regulation (PPWR, EU 2025/40): recyclability, recycled content and regulatory readiness.",
  },

  // ---- Textiles and materials ----
  "/pp-fabric": {
    title: "PP Woven Fabric Manufacturer",
    description:
      "Polypropylene woven fabric in laminated and unlaminated rolls, for bag makers, covers and technical uses.",
  },
  "/multifilament-yarn": {
    title: "PP Multifilament Yarn",
    description:
      "Polypropylene multifilament yarns in high and medium tenacity, available in three types.",
  },
  "/ink-reducers": {
    title: "Woven Sack Inks, Colours and Pigments",
    description:
      "Low-viscosity, alcohol-based inks and reducers designed for printing on treated and untreated woven sacks.",
  },
  "/masterbatch": {
    title: "Color and Additive Masterbatches",
    description:
      "Masterbatches: concentrated blends for coloring or enhancing polypropylene products, including color masterbatch.",
  },
  "/geotextiles": {
    title: "Geotextile Fabric",
    description:
      "Geotextile fabric that improves and maintains soil stability for agricultural and conservation uses.",
  },
  "/lumber-wrap": {
    title: "Lumber Wrap",
    description:
      "Protective lumber wrap covering for storing and transporting lumber and other wood products.",
  },
  "/pondlinear": {
    title: "HDPE Pond Liners",
    description:
      "Durable pond liners made from high-density polyethylene (HDPE).",
  },
  "/roofunderlayment": {
    title: "Roof Underlayment",
    description:
      "Roofing underlayment that acts as a barrier against water, wind and severe weather beneath roofing.",
  },
  "/tarpauline": {
    title: "HDPE Tarpaulins",
    description:
      "HDPE tarpaulins crafted from high-quality woven HDPE fabric, laminated with LDPE on both sides.",
  },
};

export const SITE_NAME = "RAS Polytex";
// raspoly.com is the main domain. Other domains (and the bare raspoly.com) point their canonical here.
export const CANONICAL_ORIGIN = "https://www.raspoly.com";

export const ORG = {
  name: "RAS Polytex Pvt. Ltd.",
  logo: "/assets/images/logo/logo.png",
  phone: "+91-92369-92823",
  email: "sales@raspoly.com",
  foundingDate: "1983",
  address: {
    streetAddress: "B-Block, 8th Floor, Vinayak Plaza, Maldahiya Crossing",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    postalCode: "221002",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/ras-polytex-private-limited/",
    "https://www.youtube.com/channel/UCsupekTL8hixCx72qs2Ay7g",
  ],
};

// Used by the metadata builder.
export function pageMetadata(params, path) {
  const brand = getBrand(params);
  const page = PAGES[path] || {};
  const title = page.title
    ? `${page.title} | ${brand.companyName}`
    : brand.legalName;
  const description = page.description || brand.legalName;
  const canonical = `${CANONICAL_ORIGIN}${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: brand.companyName,
      type: "website",
      locale: "en_IN",
      images: [{ url: brand.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [brand.ogImage],
    },
  };
}

// ---- Product schema: path -> category + main image (first picture on the page) ----
export const PRODUCTS = {
  "/fibc": { category: "FIBC bulk bags", image: "/assets/images/FIBC/01.jpg" },
  "/types-bags": { category: "FIBC bulk bags", image: "/assets/images/about/types-bcd-bags.webp" },
  "/baffle-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/Baffle.jpeg" },
  "/circular-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/circular.jpeg" },
  "/conical-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/conical-bag.png" },
  "/flexi-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/flexi.jfif" },
  "/food-grade-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/food-grade.avif" },
  "/four-panel-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/4panel.jpeg" },
  "/loop-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/oneloop.jpeg" },
  "/tunnel-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/tunnel.jpeg" },
  "/u-panel-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/U-panel.jpeg" },
  "/un-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/un-fibc-bags-1.jpg" },
  "/ventilated-bags": { category: "FIBC bulk bags", image: "/assets/images/FIBC/images.jfif" },
  "/ppws": { category: "Polypropylene woven bags", image: "/assets/images/small/ppws.jpeg" },
  "/bopp": { category: "Polypropylene woven bags", image: "/assets/images/small/bopp.jpeg" },
  "/laminated-unlaminated": { category: "Polypropylene woven bags", image: "/assets/images/small/laminated.jpg" },
  "/adstar": { category: "Polypropylene woven bags", image: "/assets/images/small/Block-Bottom-bags-1.jpg" },
  "/pinch": { category: "Polypropylene woven bags", image: "/assets/images/small/pinch.jpeg" },
  "/leno": { category: "Polypropylene woven bags", image: "/assets/images/small/leno.jpeg" },
  "/cargo-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/cargo-bag.jpg" },
  "/garden-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/garden-bag-new.webp" },
  "/shopping-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/shopping.jpg" },
  "/insect-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/insectrepellant.jpeg" },
  "/flame-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/flame.jpg" },
  "/asbestos-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/asbestos-bag.jpg" },
  "/dunnage-bags": { category: "Polypropylene woven bags", image: "/assets/images/small/dunnage.jpeg" },
  "/recycle-bags": { category: "Polypropylene woven bags", image: "/assets/images/about/ppwr-green-fibc.webp" },
  "/multifilament-yarn": { category: "Yarn, inks and masterbatch", image: "/assets/images/yarn/mf-yarn-banner.webp" },
  "/ink-reducers": { category: "Yarn, inks and masterbatch", image: "/assets/images/small/color&pigment.jpeg" },
  "/masterbatch": { category: "Yarn, inks and masterbatch", image: "/assets/images/small/color.jpeg" },
  "/geotextiles": { category: "Technical textiles", image: "/assets/images/small/Geotextile.jpeg" },
  "/lumber-wrap": { category: "Technical textiles", image: "/assets/images/about/lumber.jpeg" },
  "/pondlinear": { category: "Technical textiles", image: "/assets/images/small/pondliners.jpeg" },
  "/tarpauline": { category: "Technical textiles", image: "/assets/images/small/trampauline.jpeg" },
  "/pp-fabric": { category: "Technical textiles", image: "/assets/images/pp.webp" },
  "/webbings-handles": { category: "Polypropylene woven bags", image: "/assets/images/banner/multi.jpeg" },
  "/bio-degradable-bags": { category: "Polypropylene woven bags", image: "/assets/images/bio.avif" },
};

// Short name for breadcrumbs: the title without the keyword tail.
export function crumbName(path) {
  const t = PAGES[path]?.title || "";
  return t.split(":")[0].replace(/ Manufacturer( in India)?$/, "").replace(/ and Sacks$/, "");
}
