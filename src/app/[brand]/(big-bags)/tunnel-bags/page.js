import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/tunnel-bags");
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
<h1 id="hero-title">Tunnel Bags</h1>
<p className="hero-lead">Tunnel Lift FIBC Bags feature lifting tunnels that allow compatible forklift tines to pass through for handling. The design can support efficient lifting, movement and positioning during warehouse and transportation operations.</p>
<p className="hero-lead">Tunnel dimensions and bag configuration should be selected to suit the available handling equipment, load requirements and operating procedures.</p>
<ul className="chips" aria-label="Highlights">
<li>Forklift Handling</li>
<li>Lifting Tunnels</li>
<li>Bulk Transport</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/tunnel.jpeg" alt="Tunnel Lift FIBC Bags by RAS Polytex" />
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
<h3>Integrated Lift Tunnels</h3>
<p>Tunnels provide designated access for compatible forklift tines.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Bulk Bag Construction</h3>
<p>Designed for storing and transporting suitable bulk materials.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Handling Efficiency</h3>
<p>Supports lifting and positioning during material-handling operations.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Configuration Options</h3>
<p>Dimensions and additional features can be selected for the application.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Warehouse Use</h3>
<p>Suitable for operations involving regular movement of bulk bags.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Equipment Compatibility</h3>
<p>Tunnel size and safe handling method must match the equipment.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Tunnel lift bags can help streamline forklift handling when the bag and equipment are correctly matched. Always follow the bag's rated load and safe-handling instructions.</p>
</div>
<ul className="apps">
<li>Warehouse operations</li>
<li>Industrial raw materials</li>
<li>Agricultural materials</li>
<li>Bulk storage and transport</li>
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
