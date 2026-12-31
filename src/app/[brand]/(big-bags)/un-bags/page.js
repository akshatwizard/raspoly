import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/un-bags");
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
<h1 id="hero-title">UN Bags</h1>
<p className="hero-lead">UN FIBC Bags are designed for applicable dangerous-goods packaging and transportation requirements. Their use depends on the certified bag design, the classification of the material and the relevant regulatory conditions.</p>
<p className="hero-lead">Certification, marking, packaging group suitability and permitted use must be verified for the exact bag and intended dangerous goods before dispatch.</p>
<ul className="chips" aria-label="Highlights">
<li>Regulated Packaging</li>
<li>Certification Required</li>
<li>Material-Specific Selection</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/un-fibc-bags-1.jpg" alt="UN-Certified FIBC Bags by RAS Polytex" />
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
<h3>Regulatory Suitability</h3>
<p>Designed for dangerous-goods applications covered by the applicable certification.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Certified Design</h3>
<p>Use only the bag type and configuration covered by its certification.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Material Classification</h3>
<p>Selection depends on the hazardous material and applicable packaging requirements.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Marking and Records</h3>
<p>Required UN markings and documentation must be correct and current.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Configuration Control</h3>
<p>Changes to materials or construction may affect certification validity.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Safe Transport</h3>
<p>Follow all applicable regulations and handling instructions.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>UN packaging must be selected and used strictly within the scope of its certification and applicable dangerous-goods rules. Verify the current documentation and permitted contents before use.</p>
</div>
<ul className="apps">
<li>Applicable dangerous goods</li>
<li>Regulated industrial materials</li>
<li>Certified packaging applications</li>
<li>Transport compliant with relevant regulations</li>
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
