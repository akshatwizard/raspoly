import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/shopping-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-shopping-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · PP woven packaging</div>
<h1>Shopping Bags</h1>
<p className="lead">PP woven shopping bags are made from woven polypropylene fabric — the same durable material used across our small-bag range. They are built for repeated retail and grocery use, with strong handles, optional printing for branding, and sizes suited to everyday carry and promotional giveaways.</p>
<div className="specs">
<span className="spec">Woven PP fabric</span>
<span className="spec">Reusable</span>
<span className="spec">Custom print</span>
<span className="spec">Strong handles</span>
<span className="spec">Multiple sizes</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Woven polypropylene shopping bags for retail, grocery and promotional use.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/shopping.jpg" alt="PP woven shopping bags" />
</div>
<div className="body">
<h3>PP Woven Shopping Bags</h3>
<p>Shopping bags woven from polypropylene tapes for strength and long service life. Suitable for grocery and retail carry, with short or long handles for hand or shoulder use.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>Options</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Custom sizes, colours and multi-colour print for branding. Reinforced handles for heavier loads. Laminated or coated finishes where extra moisture resistance is required.</p>
</div>
</div>
<div className="body">
<h3>Printed & Promotional Bags</h3>
<p>Ideal when the bag itself carries the brand — logos and designs print clearly on woven PP. Useful as store giveaways and reusable carry bags that customers bring back.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Why PP woven shopping bags</h2>
<p>Woven polypropylene gives a strong, tear-resistant bag that stands up to repeated shopping trips. Handles can be formed from the same fabric or added as reinforced straps. Print holds well for store branding and promotions.</p>
<h3>Practical advantages</h3>
<p>Reusable by design, so customers can bring the same bag back to the store. Lightweight relative to the load they carry. PP is recyclable within standard polypropylene waste streams. Sizes can be matched to grocery, fashion retail or promotional campaigns.</p>
<div className="list">
<span>Woven PP strength</span>
<span>Reusable</span>
<span>Custom branding</span>
<span>Retail & grocery</span>
<span>Recyclable PP</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Shopping Bags?</h3>
<p>Contact RAS Polytex to discuss materials, sizes and print options.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
