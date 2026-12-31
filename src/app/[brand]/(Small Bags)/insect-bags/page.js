import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/insect-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-insect-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · Small Bags / PPWB</div>
<h1>Insect Repellent Bags</h1>
<p className="lead">An insect repellent bag is a specialized bag designed to keep insects away from stored items, particularly food products. These bags help protect contents during storage and handling where pest risk is a concern.</p>
<div className="specs">
<span className="spec">Food product protection</span>
<span className="spec">Insect-repellent properties</span>
<span className="spec">Storage & transport</span>
<span className="spec">Pest deterrent</span>
<span className="spec">Custom sizes</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Bags built to keep insects away from stored goods, especially food.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/insectrepellant.jpeg" alt="Insect Repellent Bags by RAS Polytex" />
</div>
<div className="body">
<h3>Insect Repellent Bags</h3>
<p>Specialized bags designed to keep insects away from stored items. Useful for protecting food and other packed goods during storage and long-term holding.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Typical uses</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Food products, dry commodities, grain and agricultural packing, long-term storage of bagged goods, and transport where insect risk is high.</p>
</div>
</div>
<div className="body">
<h3>Storage & Food Protection</h3>
<p>Used where pests can damage or contaminate packed products — from warehouse storage to supply-chain movement of food and dry goods that need insect protection.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Protection for stored goods</h2>
<p>Insect repellent bags from RAS Polytex are made for situations where pests can damage or contaminate packed products. The focus is on keeping insects away from stored items — particularly food — so quality and safety are maintained through storage and handling.</p>
<h3>Benefits</h3>
<p>Helps prevent infestations of pests in stored goods. Practical for industrial and agricultural packaging where food and dry commodities need extra protection. Bags can be supplied in sizes that match your packing and product weight requirements.</p>
<div className="list">
<span>Food-focused protection</span>
<span>Pest deterrent</span>
<span>Storage ready</span>
<span>Industrial packaging</span>
<span>Custom options</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Insect Repellent Bags?</h3>
<p>Contact RAS Polytex to discuss size, treatment and quantity options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
