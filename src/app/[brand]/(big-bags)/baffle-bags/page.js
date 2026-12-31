import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/baffle-bags");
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
<h1 id="hero-title">Baffle Bags</h1>
<p className="hero-lead">Baffle FIBC Bags include internal fabric panels across the corners to help the bag retain a more square or rectangular shape when filled. This can reduce bulging and support more efficient storage and pallet arrangement.</p>
<p className="hero-lead">The baffle design, dimensions and other bag features should be selected according to the material and the intended filling, storage and transport conditions.</p>
<ul className="chips" aria-label="Highlights">
<li>Shape Retention</li>
<li>Space Efficiency</li>
<li>Bulk Packaging</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/Baffle.jpeg" alt="Baffle FIBC Bags by RAS Polytex" />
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
<h3>Internal Baffles</h3>
<p>Panels sewn across the corners help maintain the filled bag's shape.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Reduced Bulging</h3>
<p>The design helps limit outward bulging compared with a conventional bag of similar use.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Storage Efficiency</h3>
<p>A more regular profile can help with warehouse and container-space planning.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Handling Options</h3>
<p>Lifting loops and other features depend on the selected specification.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Configurable Features</h3>
<p>Liners, coatings and discharge options may be available by specification.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Application-Based Design</h3>
<p>Bag construction should suit the product and operating conditions.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Baffle bags are useful where shape retention and efficient space use are priorities. Confirm the required dimensions, safe working load and material compatibility when selecting a configuration.</p>
</div>
<ul className="apps">
<li>Palletised bulk goods</li>
<li>Powders and granules</li>
<li>Industrial raw materials</li>
<li>Warehouse and container loading</li>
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
