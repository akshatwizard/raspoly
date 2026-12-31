import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/bopp");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-bopp">

<section className="hero">
<div className="eyebrow">RAS Polytex · Printed woven packaging</div>
<h1>BOPP Printed Bags</h1>
<p className="lead">BOPP laminated bags are a popular, cost-effective and eco-friendly packaging solution. Woven polypropylene is laminated with BOPP film for a strong, lightweight bag with a high-quality printed finish — suited to food, feed, seeds, fertilizers and retail-facing bulk goods.</p>
<div className="specs">
<span className="spec">High-resolution print</span>
<span className="spec">Glossy finish</span>
<span className="spec">Moisture barrier</span>
<span className="spec">High tensile strength</span>
<span className="spec">Recyclable</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Printed BOPP bags for brand visibility, strength and everyday bulk packaging.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/bopp.jpeg" alt="BOPP printed laminated woven bags" />
</div>
<div className="body">
<h3>BOPP Laminated Bags</h3>
<p>Woven PP tape laminated with printed BOPP film for tear resistance, a clean glossy look and multi-colour branding. Lightweight yet strong enough for bulk shipments of food and industrial products.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Typical uses</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Rice, wheat, spices, flour, fertilizers, seeds, sugar, grains, salt, chemicals, tea, coffee, shopping bags and other food products.</p>
</div>
</div>
<div className="body">
<h3>Food & Bulk Applications</h3>
<p>Used where print quality and product protection both matter — from retail-facing rice and flour sacks to seed and fertilizer packs that need a moisture barrier without a separate liner.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Key features of BOPP bags</h2>
<p>Solid, uniform construction for structural integrity. High tensile strength for heavy loads. Clear glossy surface for brand presentation. Waterproof performance with low electrostatic charge. Reverse printing and high-speed print processes support durable, scratch-resistant graphics.</p>
<h3>Benefits</h3>
<p>Economical to produce for high-quality, lower-cost packaging. Recyclable material supports lower waste. Lamination adds strength for bulk handling. Food-contact friendly builds help protect contents in shipping and storage. Bags can be reused for dry goods storage where suitable.</p>
<div className="list">
<span>Affordable</span>
<span>Eco-friendly</span>
<span>Strong & durable</span>
<span>Food packaging</span>
<span>High visibility</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in BOPP Printed Bags?</h3>
<p>Contact RAS Polytex to discuss print, size and laminate options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
