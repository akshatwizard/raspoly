import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/cargo-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-cargo-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · PP woven packaging</div>
<h1>Cargo Bags</h1>
<p className="lead">PP woven cargo bags are durable woven polypropylene bags for moving and storing bulk goods and larger loads. Built from the same industrial woven fabric used across our small-bag range, they handle rough handling in warehouses, trucks and container shipping.</p>
<div className="specs">
<span className="spec">Woven PP fabric</span>
<span className="spec">Heavy-duty</span>
<span className="spec">Bulk capacity</span>
<span className="spec">Reinforced build</span>
<span className="spec">Custom sizes</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Woven polypropylene cargo bags for industrial transport and storage.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/cargo-bag.jpg" alt="PP woven cargo bags" />
</div>
<div className="body">
<h3>PP Woven Cargo Bags</h3>
<p>Strong woven polypropylene bags for bulk and larger items. Open, loadable design with sturdy construction so bags stand up to repeated lifting, stacking and transit.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Typical use</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Shipping and storage of bulk materials and products in industrial, warehouse and logistics settings — where capacity and fabric strength matter more than retail styling.</p>
</div>
</div>
<div className="body">
<h3>Industrial & Logistics</h3>
<p>Used to move goods between plants, warehouses and transport. Optional print, coated fabric and handle or loop options can be matched to the load and handling method.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Built for cargo work</h2>
<p>Woven PP tape fabric gives high tear and puncture resistance relative to weight. Reinforced seams support heavier fills. Bags can be specified by size, fabric GSM and closure style for the product and route.</p>
<h3>Practical advantages</h3>
<p>Lightweight compared with rigid containers, yet strong enough for bulk packing. Fold flat when empty to save space. Polypropylene is recyclable in standard PP streams. Custom dimensions help fit pallets, trucks and storage racks.</p>
<div className="list">
<span>Woven PP strength</span>
<span>Bulk loading</span>
<span>Warehouse & transit</span>
<span>Custom sizing</span>
<span>Recyclable PP</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Cargo Bags?</h3>
<p>Contact RAS Polytex to discuss size, fabric and handling options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
