import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/flexi-bags");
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
<h1 id="hero-title">Flexi Bags</h1>
<p className="hero-lead">Flexi Bags, commonly called flexitanks, are flexible bulk containers used primarily for transporting compatible non-hazardous liquids inside suitable shipping containers. They provide a collapsible option for liquid logistics when the container, liquid and flexitank system are compatible.</p>
<p className="hero-lead">Liquid compatibility, installation, loading limits and transport conditions must be confirmed with the flexitank supplier and logistics provider before use.</p>
<ul className="chips" aria-label="Highlights">
<li>Bulk Liquid Logistics</li>
<li>Flexible Container</li>
<li>Compatibility Required</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/flexi.jfif" alt="Flexi Bags (Flexitanks) by RAS Polytex" />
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
<h3>Bulk Liquid Transport</h3>
<p>Designed for transporting suitable liquid cargo in compatible containers.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Flexible Construction</h3>
<p>The container is flexible and collapsible when not in use.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Product Compatibility</h3>
<p>Only use with liquids approved for the selected flexitank system.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Container-Based Use</h3>
<p>Requires a suitable shipping container and correct installation.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Logistics Planning</h3>
<p>Loading, unloading and route requirements must be assessed.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Safety Requirements</h3>
<p>Follow supplier instructions and all applicable transport rules.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Flexitanks are specialised liquid-logistics systems rather than standard dry-bulk FIBCs. Confirm liquid compatibility, container suitability, installation and transport requirements before selecting a solution.</p>
</div>
<ul className="apps">
<li>Compatible non-hazardous liquids</li>
<li>Selected edible oils</li>
<li>Suitable liquid food products</li>
<li>Other approved bulk liquids</li>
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
