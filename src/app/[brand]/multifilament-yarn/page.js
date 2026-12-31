import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/multifilament-yarn");
}


export default function page() {
  return (
    <>
    <section className="sectionContainer pb-0">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Multifilament Yarn's</h1>
        </div>
        <div
          className="position-relative overflow-hidden mb-5"
          style={{
            borderRadius: "15px",
            height: "clamp(240px, 38vw, 452px)",
          }}
        >
          <img loading="lazy" decoding="async"
            src="/assets/images/yarn/mf-yarn-banner.webp"
            alt="Blue polypropylene multifilament yarn bobbins on a winding machine"
            width="1600"
            height="1066"
            fetchPriority="high"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 60%",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(20,30,80,.85) 0%, rgba(20,30,80,.55) 45%, rgba(20,30,80,0) 80%)",
            }}
          />
          <div
            className="position-absolute d-flex flex-column justify-content-center"
            style={{
              inset: 0,
              padding: "clamp(16px, 4vw, 48px)",
              maxWidth: "620px",
              color: "#fff",
            }}
          >
            <div
              style={{
                fontSize: "clamp(20px, 3vw, 34px)",
                fontWeight: 600,
                lineHeight: 1.2,
                marginBottom: "14px",
              }}
            >
              Polypropylene Multifilament Yarns
            </div>
            <div className="d-flex flex-wrap" style={{ gap: "8px" }}>
              {[
                "High & medium tenacity",
                "Intermingled · Twisted · Cabled",
                "300 – 5000 denier",
              ].map((t) => (
                <span
                  key={t}
                  style={{
                    background: "rgba(255,255,255,.18)",
                    border: "1px solid rgba(255,255,255,.45)",
                    borderRadius: "30px",
                    padding: "4px 12px",
                    fontSize: "clamp(11px, 1.3vw, 14px)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    <div className="my">

<section className="section" id="overview">
<div className="wrap">
<div className="section-head">
<p className="kicker">Overview</p>
<h2>Polypropylene Multifilament Yarns</h2>
<p>Our polypropylene multifilament yarns, available in high and medium tenacity, come in three types: intermingled, twisted, and cabled, with a denier range from 500 to 4800. They serve as the ideal starting material for weaving, braiding, twisting, and sewing.</p>
</div>
<div className="features-grid">
<article className="feature-card">
<h3>High Tenacity</h3>
<p>Engineered for 6+ GPD strength, delivering reliable performance in demanding industrial applications.</p>
</article>
<article className="feature-card">
<h3>Chemical & Moisture Resistance</h3>
<p>Excellent resistance to chemicals, moisture and stress — suitable for geotextiles, filter fabrics and outdoor uses.</p>
</article>
<article className="feature-card">
<h3>Flexible & Durable</h3>
<p>Offers flexibility, abrasion resistance and long-lasting performance under rigorous conditions.</p>
</article>
<article className="feature-card">
<h3>Wide Colour Range</h3>
<p>Available in natural, black, blue and a wide range of custom colours upon request.</p>
</article>
<article className="feature-card">
<h3>Precision Winding</h3>
<p>Precision winding for coarse yarns and high-quality twisting ensure smooth performance during sewing and processing.</p>
</article>
<article className="feature-card">
<h3>Recyclable</h3>
<p>Hydrophobic, moist resistant, anti-fungal, good insulator and fully recyclable.</p>
</article>
</div>
</div>
</section>
<section className="section band" id="types">
<div className="wrap">
<div className="section-head">
<p className="kicker">Product Variants</p>
<h2>Yarn Types</h2>
<p>Available in three distinct constructions to suit different industrial processes and end-use requirements.</p>
</div>
<div className="types-grid">
<article className="type-card">
<img src="/assets/images/product/flat.jpeg" alt="Flat Yarn" />
<div className="body">
<h3>Flat Yarn</h3>
<p>Simple, fully drawn yarns without additional processing. Commonly used as weft yarns in narrow webbings, various types of ropes, specialised woven fabrics and webbings.</p>
</div>
</article>
<article className="type-card">
<img src="/assets/images/product/aim.jpeg" alt="AIM Yarn" />
<div className="body">
<h3>AIM Yarn (Air Intermingled)</h3>
<p>Produced by air pressure creating nips at regular intervals so filaments become entangled. Ideal for high-speed fabric conversion machines, stitching, weaving and braiding. Precision-wound with a stepped approach.</p>
</div>
</article>
<article className="type-card">
<img src="/assets/images/product/twisted.jpeg" alt="Twisted Yarn" />
<div className="body">
<h3>Twisted Yarn</h3>
<p>Produced by twisting flat yarns according to application requirements. Widely used in fabrics, webbings, sack stitching, FIBCs, flexible luggage, tarpaulins and similar products.</p>
</div>
</article>
</div>
</div>
</section>
<section className="section" id="applications">
<div className="wrap">
<div className="section-head">
<p className="kicker">Applications</p>
<h2>Where Our Yarns Perform</h2>
<p>Our high-tenacity PP yarns are engineered for reliable performance across a wide range of industrial and technical applications.</p>
</div>
<ul className="apps-list">
<li>Woven Sack stitching</li>
<li>Braids & Cords</li>
<li>FIBC (Flexible Intermediate Bulk Containers)</li>
<li>GEO Textiles</li>
<li>Filter Fabric</li>
<li>Carpet</li>
<li>Safety Net</li>
<li>Fishing Net</li>
<li>Sewing, Slings & Industrial Use</li>
<li>Webbing, Nets, Belts & Filtration</li>
</ul>
</div>
</section>
<section className="section band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Why RAS Polytex</p>
<h2>Features & Benefits</h2>
</div>
<ul className="benefits-list">
<li>High strength & durability</li>
<li>Hydrophobic</li>
<li>Moist Resistant</li>
<li>Anti Fungal</li>
<li>Chemical Resistant</li>
<li>Good Insulator</li>
<li>Recyclable</li>
<li>UV / Non-UV options available</li>
</ul>
<p style={{ color: "var(--muted)", maxWidth: "720px" }}>Our PP yarns deliver excellent technical performance with high tenacity and superior chemical resistance. Precision winding for coarse yarns and high-quality twisting ensure smooth and reliable performance during sewing and other industrial applications.</p>
</div>
</section>
<section className="cta-band">
<div className="wrap cta-inner">
<div>
<h2>Need the right multifilament yarn?</h2>
<p>Share your denier, colour, tenacity and application requirements with the RAS Polytex team.</p>
</div>
<Link className="btn btn-light" href="/contact">Contact RAS Polytex</Link>
</div>
</section>

    </div>
    </>
  );
}
