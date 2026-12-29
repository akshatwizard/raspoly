import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/pp-fabric");
}

// PP Fabric page (client content, Dec 2026).
export default function page() {
  return (
    <div className="pf">
<section className="hero"><div className="wrap grid"><div><div className="eyebrow">PP Fabrics</div><h1>Strength woven<br />into <em>every thread.</em></h1><p className="intro">RAS Polytex offers high-quality polypropylene (PP) woven fabrics for industrial packaging and commercial applications. Lightweight yet durable, our fabrics provide dependable performance with flexibility, tear resistance and structural stability.</p><div className="pills"><span className="pill">Durable construction</span><span className="pill">Custom specifications</span><span className="pill">Industrial applications</span></div></div>
<div className="photo"><img src="/assets/images/small/pp-fabric-hero-v2.webp" loading="lazy" decoding="async" alt="Colourful rolls of polypropylene woven fabric" /><div className="caption"><b>PP Woven Fabric Rolls</b><span>Versatile · Reliable · Customisable</span></div></div></div></section>
<section className="content"><div className="wrap"><div className="section-head"><div className="kicker">Made for real-world demands</div><h2>Performance you can build on</h2><p>Woven from polypropylene yarns, PP fabric is formed by interlacing yarns to create a strong, stable structure suited to a wide range of packaging needs.</p></div>
<div className="cards">
<article className="card"><div className="ico">⬡</div><h3>Lightweight & Durable</h3><p>A practical balance of strength and easy handling for day-to-day packaging operations.</p></article>
<article className="card"><div className="ico">✥</div><h3>High Tensile Strength</h3><p>Designed to withstand demanding handling and packaging conditions when specified appropriately.</p></article>
<article className="card"><div className="ico">♢</div><h3>Moisture Resistance</h3><p>Polypropylene offers moisture-resistant properties; protection depends on fabric construction and any coating or lamination.</p></article>
<article className="card"><div className="ico">▦</div><h3>Customisable Specifications</h3><p>Options can be tailored by width, GSM and construction to suit product requirements.</p></article>
<article className="card"><div className="ico">▤</div><h3>Versatile Applications</h3><p>Suitable for woven sacks, FIBC bags, agricultural packaging and other industrial packaging products.</p></article>
<article className="card"><div className="ico">⚙</div><h3>Lamination & Coating</h3><p>Additional coating or lamination can be considered according to intended use and required barrier properties.</p></article>
<article className="card"><div className="ico">♻</div><h3>Recyclable Material</h3><p>Polypropylene can be recycled where suitable collection and processing facilities are available.</p></article>
</div></div></section>
<div className="band"><div className="wrap specs"><div className="spec"><span className="symbol">↔</span><div><b>Width Options</b><small>Based on requirements</small></div></div><div className="spec"><span className="symbol">▦</span><div><b>GSM Choices</b><small>Specification-led selection</small></div></div><div className="spec"><span className="symbol">⚙</span><div><b>Flexible Construction</b><small>For varied end uses</small></div></div><div className="spec"><span className="symbol">✓</span><div><b>Custom Solutions</b><small>Discuss your application</small></div></div></div></div>
<section className="app"><div className="wrap appgrid"><div><div className="kicker">Where it works</div><h2>One fabric. Many possibilities.</h2><p>PP woven fabric is used across packaging and industrial supply chains. Its adaptable construction makes it a practical material choice for manufacturers seeking reliable woven packaging solutions.</p><div className="uses"><div className="use"><span>▤</span>FIBC / Big Bags</div><div className="use"><span>▧</span>Woven Sacks</div><div className="use"><span>🌱</span>Agricultural Packaging</div><div className="use"><span>▦</span>Construction Materials</div></div></div>
<aside className="cta"><h3>Looking for the right fabric specification?</h3><p>Share your intended application, required width, GSM and any coating or lamination needs with the RAS Polytex team to discuss a suitable option.</p><div className="check">✓ APPLICATION-LED FABRIC SELECTION</div></aside></div></section>

    </div>
  );
}
