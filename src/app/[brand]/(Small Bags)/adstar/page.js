import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/adstar");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sa">

<section className="hero" id="overview">
<div className="hero-grid">
<div>
<p className="eyebrow">RAS Polytex · Small Bags / PPWB</p>
<h1>AD*STAR® Block Bottom Bags</h1>
<p className="lead">Designed for dependable packaging of dry, free-flowing products, block bottom woven polypropylene bags combine a strong woven structure with a stable, box-shaped base. Their compact shape supports neat stacking, organised storage and efficient movement through industrial supply chains.</p>
<p className="lead">They are commonly selected for products such as cement, fertilizers, building materials, chemicals and granules, with suitable bag construction chosen to match the product and filling process.</p>
<div className="tags"><span>Stable Block-Bottom Shape</span><span>Woven PP Construction</span><span>Industrial Bulk Packaging</span></div>
<div className="actions"><Link className="btn" href="/contact">Discuss Your Requirement</Link><a className="btn alt" href="mailto:sales@raspoly.com">Email Sales Team</a></div>
</div>
<div className="hero-img">
<img src="/assets/images/small/Block-Bottom-bags-1.jpg" alt="Three printed AD*STAR block bottom woven polypropylene bags for industrial products" />
</div>
</div>
</section>
<section className="section" id="features">
<div className="heading"><p className="kicker">Built for practical handling</p><h2>Packaging That Holds Its Shape</h2><p>The block-bottom format is designed to make filled bags easier to handle, store and arrange during transport and warehousing.</p></div>
<div className="grid">
<article className="card"><div className="icon">01</div><h3>Stable, Box-Shaped Base</h3><p>The squared base helps filled bags stand in a regular shape and supports orderly stacking on pallets and in storage areas.</p></article>
<article className="card"><div className="icon">02</div><h3>Woven Polypropylene Structure</h3><p>Woven PP fabric provides a robust packaging structure for demanding dry-bulk handling and distribution applications.</p></article>
<article className="card"><div className="icon">03</div><h3>Designed for Bulk Products</h3><p>A practical format for a range of free-flowing powders, granules and other dry materials when matched to the right specification.</p></article>
<article className="card"><div className="icon">04</div><h3>Filling-Line Compatibility</h3><p>Valve-style and open-mouth formats can be selected according to the filling method and operating requirements.</p></article>
<article className="card"><div className="icon">05</div><h3>Product-Specific Construction</h3><p>Fabric, coating or lamination, bag dimensions and closure details should be selected around the packed material and handling conditions.</p></article>
<article className="card"><div className="icon">06</div><h3>Clear Product Presentation</h3><p>The outer surface can support product identification and brand communication, subject to the selected print and bag construction.</p></article>
</div>
</section>
<section className="section soft" id="applications">
<div className="heading"><p className="kicker">Suitable application areas</p><h2>For a Range of Dry Bulk Industries</h2><p>Block bottom woven bags are used across industrial and consumer-facing supply chains for suitable dry products.</p></div>
<div className="app-grid">
<div className="app"><strong>Cement & Building Materials</strong><span>For cement, lime, mortar and other suitable construction powders.</span></div>
<div className="app"><strong>Fertilizers</strong><span>For granular and powdered agricultural inputs.</span></div>
<div className="app"><strong>Chemicals & Granules</strong><span>For compatible dry chemical products and polymer granules.</span></div>
<div className="app"><strong>Food & Agricultural Products</strong><span>For suitable products such as flour, sugar and animal feed, subject to applicable food-contact requirements.</span></div>
</div>
</section>
<section className="section warm" id="options">
<div className="split">
<div>
<p className="kicker">Choose the right configuration</p>
<h2>Bag Options & Specification</h2>
<p>Block bottom bags can be configured in different formats. The right option depends on the product being packed, the filling equipment, storage conditions and the required handling performance.</p>
<div className="checks">
<div className="check"><b>Bag format</b><br />Valve or open-mouth style</div>
<div className="check"><b>Construction</b><br />Coated or laminated woven PP</div>
<div className="check"><b>Layer design</b><br />Single- or multi-layer options, as required</div>
<div className="check"><b>Print & finish</b><br />Selected to suit product and branding needs</div>
</div>
</div>
<aside className="spec">
<h3>Share These Details for a Quote</h3>
<ul>
<li>Product to be packed and its bulk characteristics</li>
<li>Required bag capacity or weight</li>
<li>Valve or open-mouth filling preference</li>
<li>Filling line and palletising requirements</li>
<li>Printing, coating or barrier requirements</li>
<li>Estimated order quantity and delivery destination</li>
</ul>
<p className="note">Final construction, performance and availability should be confirmed against the product and operating requirements before order placement.</p>
</aside>
</div>
</section>
<section className="section" id="enquiry">
<div className="heading"><p className="kicker">Connect with RAS Polytex</p><h2>Looking for Block Bottom Bag Packaging?</h2><p>Share your product, capacity and filling requirements with our team to discuss a suitable packaging solution.</p></div>
<div style={{ textAlign: "center" }}><a className="btn" href="mailto:sales@raspoly.com?subject=Enquiry%20for%20ADSTAR%20Block%20Bottom%20Bags">sales@raspoly.com</a> <Link className="btn alt" href="/contact">Contact Us</Link></div>
</section>

    </div>
  );
}
