import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/conical-bags");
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
<h1 id="hero-title">Conical Bags</h1>
<p className="hero-lead">Conical Bottom FIBC Bags feature a cone-shaped bottom designed to support the discharge of bulk materials. This specialised construction can be useful where controlled emptying and reduced material retention are important.</p>
<p className="hero-lead">Bag dimensions, lifting arrangements and discharge features can be selected according to the material, filling process and operational requirements.</p>
<ul className="chips" aria-label="Highlights">
<li>Conical Bottom</li>
<li>Bulk Discharge</li>
<li>Customisable Design</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/conical-bag.png" alt="Conical Bottom FIBC Bags by RAS Polytex" />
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
<h3>Cone-Shaped Bottom</h3>
<p>A conical base supports discharge from the bottom of the bag.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Discharge-Focused Design</h3>
<p>Designed for applications that require a suitable bottom-emptying arrangement.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Woven Fabric Body</h3>
<p>Woven polypropylene fabric provides the main bag structure.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Discharge Options</h3>
<p>Outlet size and closure details should match the application.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Bulk Material Handling</h3>
<p>Can be used for compatible powders, granules and dry bulk materials.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Made for the Process</h3>
<p>Configuration depends on product flow and handling equipment.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Conical-bottom bags are used where the discharge arrangement is an important part of the bulk-handling process. Confirm product flow characteristics and outlet requirements before specifying a bag.</p>
</div>
<ul className="apps">
<li>Powders and granules</li>
<li>Industrial processing</li>
<li>Dry bulk materials</li>
<li>Material transfer operations</li>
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
