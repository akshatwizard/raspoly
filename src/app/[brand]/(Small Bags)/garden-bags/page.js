import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/garden-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-garden-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · PP woven packaging</div>
<h1>Garden Bags</h1>
<p className="lead">PP woven garden bags are strong woven polypropylene bags for collecting and moving garden waste, leaves, clippings, soil and yard debris. Built from durable woven fabric, they stand up to outdoor use and repeated filling without the bulk of rigid bins.</p>
<div className="specs">
<span className="spec">Woven PP fabric</span>
<span className="spec">Yard waste ready</span>
<span className="spec">Reusable</span>
<span className="spec">Strong handles</span>
<span className="spec">Outdoor use</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Woven polypropylene garden bags for cleanup, waste collection and yard work.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/garden-bag-new.webp" alt="PP woven garden bags" />
</div>
<div className="body">
<h3>PP Woven Garden Bags</h3>
<p>Open, easy-to-fill woven polypropylene bags for leaves, branches, grass clippings and general garden waste. Tear-resistant fabric and sturdy handles for carrying filled bags across the yard.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Typical use</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Collecting leaves and prunings, moving soil or mulch in small loads, and bagging garden waste for disposal or compost — for homes, landscapers and municipal yard programs.</p>
</div>
</div>
<div className="body">
<h3>Waste & Cleanup Bags</h3>
<p>Designed for rough outdoor handling. Fold flat when empty. Optional UV-stabilised fabric for longer life in sunlight. Sizes can be matched to household or commercial cleanup volumes.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Built for the garden</h2>
<p>Woven PP gives a bag that resists tearing from twigs and dry debris better than thin film sacks. Handles support lifting when the bag is full. Bags pack small in storage between seasons.</p>
<h3>Practical advantages</h3>
<p>Reusable across seasons where the fabric remains sound. Lightweight to carry empty, strong enough when filled. Polypropylene is recyclable in standard PP streams. Custom colours and print available for branded landscaping or municipal programs.</p>
<div className="list">
<span>Woven PP strength</span>
<span>Leaves & clippings</span>
<span>Reusable</span>
<span>Outdoor durable</span>
<span>Recyclable PP</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Garden Bags?</h3>
<p>Contact RAS Polytex to discuss size, fabric and handle options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
