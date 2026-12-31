import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/four-panel-bags");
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
<h1 id="hero-title">Four-Panel Bags</h1>
<p className="hero-lead">Four-panel FIBC bags are designed for storing and transporting dry, granular and bulk materials. Their four-panel construction forms a rectangular shape when filled, helping support a neat profile for handling and storage.</p>
<p className="hero-lead">Made from woven polypropylene fabric, these bags feature lifting loops for movement by suitable handling equipment. Depending on the application, options may include liners, coatings and different discharge configurations to suit material and operational requirements.</p>
<ul className="chips" aria-label="Highlights">
<li>Industrial Packaging</li>
<li>Bulk Material Handling</li>
<li>Customisable Options</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/4panel.jpeg" alt="Four-Panel FIBC Bags by RAS Polytex" />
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
<h3>Strong Woven Fabric</h3>
<p>Polypropylene woven fabric offers a lightweight and durable construction for suitable bulk packaging applications.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Four-Panel Construction</h3>
<p>Four fabric panels create a rectangular bag shape when filled, supporting a tidy and structured profile.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Convenient Lifting</h3>
<p>Integrated lifting loops allow handling with compatible forklifts or cranes, following safe handling procedures.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Configurable Options</h3>
<p>Liners, coatings and discharge features may be specified according to product and handling requirements.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Versatile Applications</h3>
<p>Suitable for a range of dry, granular and powdered materials, subject to bag specifications and compatibility.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Application-Based Design</h3>
<p>Bag dimensions and features can be selected to suit material characteristics, storage and transportation needs.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Four-panel FIBC bags provide a practical format for moving and storing bulk products. Select the appropriate bag construction and configuration based on the material, filling method and intended handling conditions.</p>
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
