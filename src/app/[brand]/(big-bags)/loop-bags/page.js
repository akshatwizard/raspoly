import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/loop-bags");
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
<h1 id="hero-title">Loop Bags</h1>
<p className="hero-lead">Single Loop and Two Loop FIBC Bags are designed as practical, cost-effective bulk containers for applications that need simple handling and a single or double lifting point. They are used for suitable materials across agriculture and industry, including fertilisers, seeds, cement, lime and fish feed.</p>
<p className="hero-lead">The RAS Polytex website highlights ease of handling and a favourable packaging-weight ratio compared with conventional four-loop styles. Actual performance depends on bag design, load rating and application; always follow the bag's handling instructions.</p>
<ul className="chips" aria-label="Highlights">
<li>Single or Double Lift Point</li>
<li>Cost-Effective Packaging</li>
<li>Bulk Material Handling</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/loop-bags-v3.webp" alt="Single Loop / Two Loop FIBC Bags by RAS Polytex" />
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
<h3>Single or Double Lift</h3>
<p>Self-supporting one- or two-point lifting arrangement, according to the selected design.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Practical Construction</h3>
<p>A lightweight packaging format for suitable dry bulk products.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Easy Handling</h3>
<p>Designed to support straightforward movement with compatible equipment and procedures.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Application Options</h3>
<p>Bag dimensions and details should be selected to suit the material and operating process.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Broad Uses</h3>
<p>Suitable for selected agricultural, fertiliser and industrial products.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Load-Specific Selection</h3>
<p>Confirm safe working load, lifting method and compatibility before use.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Single and two-loop bags offer a practical option for suitable bulk materials. Select the configuration based on the required lifting points, load rating and handling process.</p>
</div>
<ul className="apps">
<li>Agriculture and seeds</li>
<li>Fertilisers and lime</li>
<li>Cement and dry materials</li>
<li>Fish feed and industrial products</li>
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
