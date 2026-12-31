import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/asbestos-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-asbestos-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · Small Bags / PPWB</div>
<h1>Asbestos Bags</h1>
<p className="lead">Asbestos bags are specialized containers designed to safely store, transport and handle asbestos materials. Manufactured with durable woven polypropylene construction for containment, handling and disposal of asbestos-containing materials.</p>
<div className="specs">
<span className="spec">Woven polypropylene</span>
<span className="spec">Heavy-duty build</span>
<span className="spec">Secure containment</span>
<span className="spec">Warning labels</span>
<span className="spec">Custom sizes</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Specialized bags for safe handling, storage and transport of asbestos-containing materials.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/asbestos-bag-v2.webp" alt="Asbestos Bags by RAS Polytex" />
</div>
<div className="body">
<h3>Asbestos Bags</h3>
<p>Robust woven polypropylene bags built to withstand tearing and puncturing. Designed for safe containment of asbestos materials during storage, handling and disposal.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Typical uses</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Handling and disposal of asbestos-containing materials (ACMs), renovation and demolition projects, transport to licensed disposal facilities, and abatement work.</p>
</div>
</div>
<div className="body">
<h3>Handling & Disposal</h3>
<p>Primarily used for safe handling, storage and disposal of asbestos-containing materials. Strong closures and clear warning labels support controlled containment throughout the process.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Safe containment for hazardous materials</h2>
<p>Asbestos bags from RAS Polytex are built from durable woven polypropylene for tear and puncture resistance. Secure closures and warning labels help keep asbestos materials contained during storage, transport and disposal, supporting safer handling on site.</p>
<h3>Compliance & safety</h3>
<p>These bags are intended for use in line with occupational health and safety requirements for hazardous materials. Proper handling, PPE and licensed disposal remain essential whenever asbestos-containing materials are moved or stored.</p>
<div className="list">
<span>Woven PP strength</span>
<span>Secure closures</span>
<span>Warning labels</span>
<span>Containment focused</span>
<span>Custom options</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Asbestos Bags?</h3>
<p>Contact RAS Polytex to discuss size, construction and quantity options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
