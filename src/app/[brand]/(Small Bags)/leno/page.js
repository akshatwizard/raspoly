import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/leno");
}

// Small bag page (client content, Dec 2026).
export default function page() {
  return (
    <div className="sb sbx-leno">

<section className="hero">
<div className="eyebrow">RAS Polytex · Woven mesh packaging</div>
<h1>Leno Bags</h1>
<p className="lead">Leno is a weaving technique where adjacent warp tapes twist around weft tapes, locking each weft securely in place. Made from polypropylene, leno bags are flexible, durable, moisture-resistant, and capable of handling heavy loads. They provide excellent ventilation, visibility, and easy transport, making them ideal for agricultural storage without harming the contents. The bags feature reinforced stitching with top hemming and drawstrings.</p>
<div className="specs">
<span className="spec">Breathable mesh</span>
<span className="spec">Moisture-resistant</span>
<span className="spec">Heavy-load capable</span>
<span className="spec">Reinforced stitching</span>
<span className="spec">Drawstring closure</span>
</div>
</section>
<section>
<div className="head">
<h2>Products</h2>
<p>PP Leno bags for packing, storing and transporting produce and bulk goods that need airflow.</p>
</div>
<div className="products">
<article className="card">
<div className="photo">
<img src="/assets/images/small/leno.jpeg" alt="Coloured PP leno mesh fabric rolls" />
</div>
<div className="body">
<h3>PP Leno Mesh Bags</h3>
<p>Open-mesh polypropylene bags made with the leno weave for strength and airflow. Suitable for fruits, vegetables and other produce that benefit from ventilation during storage and transport.</p>
</div>
</article>
<article className="card">
<div className="photo">
<img src="/assets/images/small/leno2.jpeg" alt="Onions packed in red leno mesh bags" />
</div>
<div className="body">
<h3>Produce & Farm Leno Bags</h3>
<p>Ideal for onions, potatoes, citrus, firewood, animal feed, groundnuts, flowers and shellfish. The mesh reduces sweating and rotting, keeps contents visible, and works with top hemming and drawstring closure.</p>
</div>
</article>
</div>
</section>
<section className="story">
<div className="inner">
<h2>PP Leno Bags: Features</h2>
<p>Leno bags combine a locked weft structure with an open mesh, so air can circulate while the bag still holds heavy loads. Reinforced stitching and top hemming support repeated handling in warehouses and on farm sites.</p>
<h3>Why choose Leno</h3>
<p>Safe, hygienic packaging for perishable goods. Excellent breathability helps prevent odours and fungal growth. The open structure reduces sweating and rotting of produce. Non-toxic and suitable for cold-storage environments.</p>
<div className="list">
<span>Safe & hygienic</span>
<span>High breathability</span>
<span>Reduces produce rot</span>
<span>Cold-storage friendly</span>
</div>
</div>
</section>
<div className="contact">
<div>
<h3>Interested in Leno Bags?</h3>
<p>Contact RAS Polytex to discuss your required bag specification.</p>
</div>
<Link className="btn" href="/contact">Contact Us</Link>
</div>

    </div>
  );
}
