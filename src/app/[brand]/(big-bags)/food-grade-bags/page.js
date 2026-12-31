import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/food-grade-bags");
}

// FIBC product page (client content, Dec 2026).
export default function page() {
  return (
    <div className="fs">

<section className="hero" aria-labelledby="hero-title">
<div className="wrap">
<div className="hero-grid">
<div>
<p className="eyebrow">Bulk Packaging Solutions</p>
<h1 id="hero-title">Food-Grade Bags</h1>
<p className="hero-lead">Food-Grade FIBC Bags are intended for suitable food-related bulk packaging applications where hygienic handling and appropriate material selection are essential. Contact surfaces, liners and manufacturing controls must meet the requirements applicable to the intended food use.</p>
<p className="hero-lead">Food-contact compliance, documentation and certifications must be confirmed for the specific bag, materials and application before use.</p>
<ul className="chips" aria-label="Highlights">
<li>Food-Related Packaging</li>
<li>Hygiene Considerations</li>
<li>Application Compliance</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/food-grade.avif" alt="Food-Grade FIBC Bags by RAS Polytex" />
</figure>
</div>
</div>
</div>
</section>
<section className="variant" id="features">
<div className="wrap">
<div className="section-head">
<p className="kicker">Practical design details</p>
<h2>Key Features</h2>
<p>Practical design details for everyday bulk packaging operations.</p>
</div>
<div className="cards">
<article className="card">
<div className="icon">01</div>
<h3>Material Selection</h3>
<p>Materials and contact surfaces should be suitable for the intended food application.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Hygienic Handling</h3>
<p>Storage and handling procedures should protect the bag from contamination.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Liner Options</h3>
<p>Suitable liners may be specified where required by the application.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Product Compatibility</h3>
<p>Confirm compatibility with the particular food ingredient or product.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Configurable Bag Design</h3>
<p>Dimensions and filling or discharge options depend on the specification.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Compliance Verification</h3>
<p>Certifications and food-contact suitability must be verified for the actual product.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Food-related packaging requires careful material and process controls. Verify food-contact declarations, hygiene requirements and any required certifications for the exact bag supplied.</p>
</div>
<ul className="apps">
<li>Grains and seeds</li>
<li>Sugar and dry ingredients</li>
<li>Food-processing materials</li>
<li>Other compatible food products</li>
</ul>
</div>
</section>
<section className="cta-band">
<div className="wrap cta-inner">
<div>
<h2>Looking for the right FIBC bag?</h2>
<p>Share your material, size and handling requirements with the RAS Polytex team.</p>
</div>
<Link className="btn btn-light" href="/contact">Contact RAS Polytex</Link>
</div>
</section>

    </div>
  );
}
