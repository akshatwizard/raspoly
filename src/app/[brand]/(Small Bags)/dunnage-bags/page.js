import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/dunnage-bags");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-dunnage-bags">

<section className="hero">
<div className="eyebrow">RAS Polytex · Cargo protection</div>
<h1>Dunnage Bags</h1>
<p className="lead">Dunnage bags are user-friendly and inflate quickly with an inflator connected to a compressed air source. They provide a safe solution for shipping and receiving, are waterproof, and install easily using compressed air — often from a truck air system or a site compressor.</p>
<div className="specs">
<span className="spec">Quick inflation</span>
<span className="spec">Load restraint</span>
<span className="spec">Waterproof</span>
<span className="spec">Lightweight</span>
<span className="spec">Shock absorbing</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>Inflatable dunnage bags to stabilise cargo and reduce damage in transit.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/dunnage.jpeg" alt="Dunnage bags for cargo load restraint" />
</div>
<div className="body">
<h3>Inflatable Dunnage Bags</h3>
<p>Air cushions that fill voids between cargo and container or truck walls. Once inflated they hold loads in place, limit movement in transit, and protect goods without hard bracing.</p>
</div>
</article>
<article className="card">
<div className="photo" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "28px 24px", background: "linear-gradient(145deg,#f7f9fc,#eef2f8)" }}>
<div style={{ width: "100%" }}>
<p style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#92713a" }}>How they work</p>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.75", color: "#3d4a5c", fontWeight: "500" }}>Place in gaps, connect to compressed air, inflate until firm. Deflate for reuse or disposal. Air flexibility absorbs shocks and fits irregular load shapes.</p>
</div>
</div>
<div className="body">
<h3>Shipping & Receiving Use</h3>
<p>Used for safe load control during road, rail and container transport. Fast inflation and deflation save handling time, and the lightweight design helps keep transport costs down.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>Features</h2>
<p>Load restraint using air pressure for safe, effective control during transportation. Rapid inflation and deflation save time on loading docks. Inflating the bags does not damage the cargo. The flexibility of air accommodates load irregularities and acts as a shock absorber when freight shifts.</p>
<h3>Why dunnage bags</h3>
<p>Once inflated, they help prevent load movement in transit and protect cargo. Lightweight construction reduces added weight compared with timber or heavy bracing, while still filling voids securely.</p>
<div className="list">
<span>Air-pressure restraint</span>
<span>Fast inflate / deflate</span>
<span>Cargo-safe</span>
<span>Shock absorber</span>
<span>Lower transport weight</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Dunnage Bags?</h3>
<p>Contact RAS Polytex to discuss sizes and specifications for your loads.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
