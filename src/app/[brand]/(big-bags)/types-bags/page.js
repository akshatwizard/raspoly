import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/types-bags");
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
<h1 id="hero-title">Type B, C and D Bags</h1>
<p className="hero-lead">Type B, C and D FIBC Bags are specialised bulk bags intended for applications where electrostatic discharge needs to be considered while handling dry, combustible materials. Each type uses a different fabric or construction approach, and selection must be based on the material, risk assessment and operating conditions.</p>
<p className="hero-lead">Type C bags require proper grounding during use. Type B and Type D are not interchangeable, and neither should be assumed suitable for every hazardous environment. Confirm the bag certification, operating instructions and applicable safety requirements before use.</p>
<ul className="chips" aria-label="Highlights">
<li>Type B</li>
<li>Type C — Groundable</li>
<li>Type D — Static Dissipative</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/about/types-bcd-bags.webp" alt="Type B, C and D FIBC Bags by RAS Polytex" />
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
<div className="icon">B</div>
<h3>Type B FIBC Bags</h3>
<p>Use low-breakdown-voltage fabric designed to reduce the risk of propagating brush discharges. Confirm suitability for the specific combustible material and environment.</p>
</article>
<article className="card">
<div className="icon">C</div>
<h3>Type C FIBC Bags</h3>
<p>Use conductive fabric and interconnected threads to dissipate charge when correctly connected to a verified grounding point.</p>
</article>
<article className="card">
<div className="icon">D</div>
<h3>Type D FIBC Bags</h3>
<p>Use specialised static-dissipative fabric designed to control electrostatic discharge under specified conditions without a conventional grounding connection.</p>
</article>
<article className="card">
<div className="icon">✓</div>
<h3>Application Assessment</h3>
<p>Choose the bag type according to the combustible material, surrounding atmosphere and documented risk assessment.</p>
</article>
<article className="card">
<div className="icon">⚙</div>
<h3>Safe Operating Procedure</h3>
<p>Follow the manufacturer's instructions for filling, discharge, handling and grounding where required.</p>
</article>
<article className="card">
<div className="icon">▤</div>
<h3>Verification and Records</h3>
<p>Check current certification, bag markings and permitted use before each relevant application.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Choose the Correct Electrostatic Protection</h2>
<p>Type B, C and D FIBCs have different electrostatic performance characteristics. The correct choice depends on the specific process and risk assessment; Type C bags must be properly grounded, and all types must be used within their approved conditions.</p>
</div>
<ul className="apps">
<li>Type B: selected dry combustible materials</li>
<li>Type C: applications with verified grounding</li>
<li>Type D: applications approved for its fabric system</li>
<li>All types: verify certification and instructions</li>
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
