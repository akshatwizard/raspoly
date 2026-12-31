import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/u-panel-bags");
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
<h1 id="hero-title">U-Panel Bags</h1>
<p className="hero-lead">Designed for dependable bulk handling, U-panel FIBC bags combine a practical construction with strength and versatility for the storage and transportation of dry, free-flowing materials.</p>
<p className="hero-lead">U-panel FIBC bags are constructed with a U-shaped body panel and two side panels, helping the bag maintain a stable, practical form when filled. Typically made from woven polypropylene fabric, they are used for handling a wide range of dry bulk materials. Depending on the application, specifications may include liners, coated fabric and different filling or discharge configurations.</p>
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
<img src="/assets/images/FIBC/U-panel.jpeg" alt="U-Panel FIBC Bags by RAS Polytex" />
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
<h3>Strong Woven Construction</h3>
<p>Polypropylene woven fabric provides a lightweight structure designed for bulk handling applications.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Stable Bag Shape</h3>
<p>The U-panel construction supports a practical shape during filling, storage and transportation.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Space-Efficient Handling</h3>
<p>A useful option for organising and moving dry bulk materials through supply chains.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Flexible Configurations</h3>
<p>Options such as liners, coatings and discharge arrangements can be selected to suit the intended use.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Multiple Applications</h3>
<p>Suitable for a range of dry and granular products, subject to bag specifications and product compatibility.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Application-Led Selection</h3>
<p>Bag dimensions and features can be considered according to material, handling method and storage needs.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Made for Bulk Material Handling</h2>
<p>U-panel FIBC bags offer a practical packaging format for businesses that need to store or transport dry bulk materials efficiently. The final configuration should be selected to match the material and handling conditions.</p>
</div>
<ul className="apps">
<li>Grains and seeds</li>
<li>Powders and granules</li>
<li>Industrial raw materials</li>
<li>Aggregates and dry materials</li>
</ul>
</div>
</section>
<section className="cta-band">
<div className="wrap cta-inner">
<div>
<h2>Looking for the right FIBC configuration?</h2>
<p>Discuss your product, dimensions and handling requirements with the RAS Polytex team.</p>
</div>
<Link className="btn btn-light" href="/contact">Contact RAS Polytex</Link>
</div>
</section>

    </div>
  );
}
