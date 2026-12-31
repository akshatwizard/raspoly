import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/ppws");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sp">

<section className="hero"><div className="hero-grid"><div><div className="eyebrow">RAS Polytex · Woven packaging</div><h1>PP Woven Bags</h1>
<p className="lead">PP woven bags are PP plastic bags produced by the weaving process. To create a fabric for the needs of the plastic industry, several threads or tapes are weaved in two directions (warp and weft). This process is known as weaving. One type of thermoplastic resin material created by the polymerization of propylene is polypropylene (PP).</p>
<div className="specs"><span className="spec">Agriculture packaging</span><span className="spec">Food contact packaging</span><span className="spec">Geotechnical engineering</span><span className="spec">Flood control</span><span className="spec">Special applications</span></div></div>
<div className="hero-visual"><img src="/assets/images/small/ppws.jpeg" alt="PP woven bags and sacks stacked for packaging" /></div></div></section>
<section><div className="head"><h2>Applications of PP Woven Bags</h2><p>Polypropylene woven bags are used for transporting and storing a range of products and materials.</p></div>
<div className="application-list">
<article className="application"><h3>Agriculture packaging</h3><p>Polypropylene woven bags for agricultural use. Agriculture products including feed, fruits, vegetables, aquatic products, etc. are frequently transported and stored in woven bags.</p></article>
<article className="application"><h3>Food contact packaging</h3><p>These bags are also increasingly being used to package foods such as maize, rice, flour, and others.</p></article>
<article className="application"><h3>Geotechnical engineering</h3><p>Woven PP fabrics are used in buildings, ports, mines, railroads, irrigation projects, roads, and other structures. Their capacity to filter, drain, isolate, and prevent seepage makes them favoured geosynthetics.</p></article>
<article className="application"><h3>Flood control</h3><p>PP woven bags used as flood control items help minimize the negative impacts of floods. Woven polypropylene sandbags are frequently required for river banks, dams, and similar projects.</p></article>
<article className="application"><h3>Special applications</h3><p>PP woven bags can be customized for specialized uses. Examples include UV-resistant versions that last longer when exposed to sunshine.</p></article>
</div></section>
<section className="story"><div className="inner"><h2>Reusable and recyclable material</h2><p>Polypropylene is a 100% recyclable material that is both reusable and recyclable. The makers of woven bags and other sellers reuse these bags after several uses to create other consumable goods.</p></div></section>
<section className="contact"><div><h3>Interested in PP Woven Bags?</h3><p>Contact RAS Polytex to discuss your packaging requirements.</p></div><Link className="btn" href="/contact">Contact Us</Link></section>

    </div>
  );
}
