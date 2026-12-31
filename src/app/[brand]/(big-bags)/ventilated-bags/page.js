import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/ventilated-bags");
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
<h1 id="hero-title">Ventilated Bags</h1>
<p className="hero-lead">Ventilated FIBC Bags use airflow openings or mesh sections to encourage air circulation around packed products. They are intended for applications where ventilation is beneficial during storage and transportation.</p>
<p className="hero-lead">The ventilation pattern and bag construction should be selected according to the product, storage environment and handling requirements.</p>
<ul className="chips" aria-label="Highlights">
<li>Air Circulation</li>
<li>Agricultural Packaging</li>
<li>Product-Specific Design</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#features">Key Features</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/images.jfif" alt="Ventilated FIBC Bags by RAS Polytex" />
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
<h3>Airflow Panels</h3>
<p>Ventilation openings or mesh sections allow air to circulate.</p>
</article>
<article className="card">
<div className="icon">02</div>
<h3>Product-Specific Use</h3>
<p>Designed for products that benefit from airflow during storage or transit.</p>
</article>
<article className="card">
<div className="icon">03</div>
<h3>Woven Construction</h3>
<p>Woven polypropylene fabric forms the main bag structure.</p>
</article>
<article className="card">
<div className="icon">04</div>
<h3>Ventilation Choices</h3>
<p>Panel placement and size should be matched to the application.</p>
</article>
<article className="card">
<div className="icon">05</div>
<h3>Agricultural Uses</h3>
<p>May suit selected produce such as onions, potatoes or firewood.</p>
</article>
<article className="card">
<div className="icon">06</div>
<h3>Storage Considerations</h3>
<p>Ventilation does not replace appropriate moisture and storage management.</p>
</article>
</div>
</div>
</section>
<section className="variant band">
<div className="wrap">
<div className="section-head">
<p className="kicker">Use cases</p>
<h2>Bulk Packaging for Diverse Industries</h2>
<p>Ventilated bags can be considered for compatible products that need airflow. The final design should account for product type, environmental conditions and transport requirements.</p>
</div>
<ul className="apps">
<li>Selected agricultural produce</li>
<li>Onions and potatoes</li>
<li>Firewood</li>
<li>Other products requiring airflow</li>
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
