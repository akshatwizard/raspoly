import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/circular-bags");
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
<h1 id="hero-title">Circular Bags</h1>
<p className="hero-lead">Circular FIBC bags are designed for storing and transporting dry, granular and bulk materials. Their circular woven polypropylene construction provides a practical bulk-packaging format for suitable industrial and agricultural applications.</p>
<p className="hero-lead">Depending on the application, bags may be configured with suitable lifting loops, liners, coatings and filling or discharge options to meet handling and material requirements.</p>
<ul className="chips" aria-label="Highlights">
<li>Bulk Packaging</li>
<li>Circular Woven Fabric</li>
<li>Configurable Options</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/circular.jpeg" alt="Circular FIBC Bags by RAS Polytex" />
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
<h3>Woven Polypropylene Fabric</h3>
<p>Circular woven construction offers a practical format for suitable bulk packaging applications.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Circular Construction</h3>
<p>The body is made using circular woven fabric to create the bag structure.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Handling Options</h3>
<p>Lifting arrangements can be selected for compatible handling equipment.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Configuration Choices</h3>
<p>Liners, coatings and discharge features may be specified as required.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Bulk Material Use</h3>
<p>Suitable for compatible dry, granular and powdered materials.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Application-Based Design</h3>
<p>Dimensions and features can be selected to suit the product and handling process.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Circular FIBC bags provide a practical format for bulk storage and transportation. Select the bag construction and configuration according to material compatibility and intended handling conditions.</p>
</div>
<ul className="apps">
<li>Agriculture and grains</li>
<li>Powders and granules</li>
<li>Industrial raw materials</li>
<li>Minerals and dry materials</li>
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
