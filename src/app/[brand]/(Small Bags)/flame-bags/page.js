import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/flame-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-flame-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · Small Bags / PPWB</div>
<h1>Flame Retardant Bags</h1>
<p className="lead">A flame retardant bag is specifically designed to resist ignition and slow the spread of fire. These bags are made for safer storage and transport where fire risk needs to be reduced.</p>
<div className="specs">
<span className="spec">Resists ignition</span>
<span className="spec">Slows fire spread</span>
<span className="spec">Industrial safety</span>
<span className="spec">Durable construction</span>
<span className="spec">Custom sizes</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Bags built to resist ignition and support safer handling of sensitive goods.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/flame.jpg" alt="Flame Retardant Bags by RAS Polytex" />
</div>
<div className="body">
<h3>Flame Retardant Bags</h3>
<p>Specialized bags designed to resist ignition and slow the spread of fire. Suited for storage and transport where an added layer of fire safety is required.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Typical uses</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Industrial packaging, workplace safety storage, transport of sensitive materials, and applications where fire risk must be minimized.</p>
</div>
</div>
<div className="body">
<h3>Industrial & Safety Use</h3>
<p>Used in industrial and laboratory settings to store materials or equipment where compliance with safety needs and reduced fire risk matter.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Safer handling where fire risk matters</h2>
<p>Flame retardant bags from RAS Polytex are designed to resist ignition and slow the spread of fire. They support safer storage and transport in environments where an extra safety layer is required for packed goods.</p>
<h3>Benefits</h3>
<p>Enhanced safety by reducing fire risk around stored or moved goods. Durable construction for demanding industrial use. Available in sizes and builds that match your packaging and handling needs.</p>
<div className="list">
<span>Fire resistance</span>
<span>Industrial safety</span>
<span>Durable</span>
<span>Storage ready</span>
<span>Custom options</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Flame Retardant Bags?</h3>
<p>Contact RAS Polytex to discuss size, treatment and quantity options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
