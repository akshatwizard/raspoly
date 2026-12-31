import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/ink-reducers");
}

// Ink & Masterbatches (client content, Dec 2026). #inks and #masterbatch anchors are linked from the menu and /masterbatch redirect.
export default function page() {
  return (
    <div className="ik">

<section className="hero" aria-labelledby="hero-title">
<div className="wrap">
<div className="hero-grid">
<div>
<p className="eyebrow">Inks & Masterbatches</p>
<h1 id="hero-title">Ink & Masterbatches</h1>
<p className="hero-lead">Our woven sack inks are primarily low-viscosity and alcohol-based, designed for both treated and untreated woven sack fabrication. These inks can be printed using flexographic printing technology and are formulated with various resistant properties, including urea resistance, alkali resistance, and rub resistance. Woven sacks are primarily used for outer packaging of products.</p>
<ul className="chips" aria-label="Highlights">
<li>Woven Sack Inks</li>
<li>Colour Masterbatch</li>
<li>High Performance</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Contact RAS Polytex</Link>
<a className="btn btn-ghost" href="#inks">Woven Sack Inks</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/small/color&pigment.jpeg" alt="Woven Sack Inks, Colours and Pigments" />
</figure>
</div>
</div>
</div>
</section>
<section className="variant" id="inks">
<div className="wrap content">
<div className="section-head">
<p className="kicker">Printing Solutions</p>
<h2>Woven Sack Inks</h2>
</div>
<p>Our woven sack inks are primarily low-viscosity and alcohol-based, designed for both treated and untreated woven sack fabrication. These inks can be printed using flexographic printing technology and are formulated with various resistant properties, including urea resistance, alkali resistance, and rub resistance. Woven sacks are primarily used for outer packaging of products.</p>
<h3>HDPE Woven Sack Fabrics Printing Inks</h3>
<p>Our HDPE woven sack printing inks are of superior quality, meeting our customers' highest standards. They are ideal for high-speed printing and fine line applications on polyethylene film. Our gravure inks boast excellent adhesion, gloss, depth, print finish, and high print density.</p>
<h3>Features:</h3>
<ul>
<li>Sharp Print ability</li>
<li>High Strength</li>
<li>Good scratch Resistance</li>
<li>Compliance with global standards and specifications.</li>
<li>Suitable for printing on both untreated and treated HDPE/PP woven sacks.</li>
<li>Resistance to alkali and urea.</li>
<li>Ultra-gloss inks available for domestic and international markets</li>
</ul>
<p>Our highly efficient inks can be used on both polyester and BOPP films, featuring high print density, excellent print finish, and adhesion properties. They find versatile applications on various substrates, including pan, oil and vanaspati, soap wrappers, and more.</p>
<h3>Substrates:</h3>
<p>These inks can be printed on all types of polyethylene, requiring a treatment level of 38 dynes/cm for optimal adhesion and resistance properties.</p>
<h3>Ink Preparation:</h3>
<p>Mix 5% of catalyst (Hardener A) and 5% of catalyst (Hardener B) with AR ink at the time of printing, stirring well. A lower proportion of catalyst may lead to inferior resistance properties.</p>
<h3>Press Returns:</h3>
<p>Press returns should be mixed with fresh inks in a ratio of 1:4, ensuring that the amount of catalyst corresponds to the quantity of fresh ink.</p>
<h3>Diluents:</h3>
<p>Our inks tolerate a wide range of solvents to accommodate variations in press speed and conditions. Recommended diluents include toluene or a blend of isopropyl alcohol, with butyl alcohol suggested as a retarder.</p>
<h3>Resistance Testing:</h3>
<p>After a minimum of 48 hours of curing, prints should be immersed in a 2% aqueous sodium hydroxide solution for 24 hours. Following this, the prints should be rinsed under tap water and gently rubbed with cotton soaked in water; the prints must not come off. Our two-pack ultra-gloss AR inks are ideal for detergent, washing powder, oil/ghee, spice packaging, and all food packaging containing oils and spices. Inferior resistance properties may result from:</p>
<ul>
<li><strong>A treatment level lower than the recommended 38 dynes/cm</strong></li>
<li><strong>Improper catalyst ratio or mixing</strong></li>
</ul>
<h3>Colour Range:</h3>
<p>We offer a full range of Pantone basic shades, including metallic and ARSR shades, as well as lightfast shades.</p>
<div className="img-grid">
<figure>
<img src="/assets/images/small/color&pigment.jpeg" alt="Woven Sack Inks, Colours and Pigments" />
</figure>
<figure>
<img src="/assets/images/small/color&pigment2.jpeg" alt="Woven Sack Inks, Colours and Pigments" />
</figure>
<figure>
<img src="/assets/images/banner/masterbatch.webp" alt="Color and Additive Masterbatches" />
</figure>
</div>
</div>
</section>
<section className="variant band" id="masterbatch">
<div className="wrap content">
<div className="section-head">
<p className="kicker">Colour Concentrates</p>
<h2>Masterbatch</h2>
<p>Colour masterbatch is a concentrated blend of pigments and polymer carriers used to achieve vibrant, uniform and consistent colours in plastic products. Available in a wide range of shades, it helps enhance the visual appeal and colour consistency of plastic materials. Suitable colour masterbatch selection ensures smooth colour dispersion and reliable results across various plastic manufacturing applications.</p>
</div>
<div className="img-grid">
<figure>
<img src="/assets/images/small/color.jpeg" alt="Color Masterbatch" />
</figure>
<figure>
<img src="/assets/images/small/uv.jpeg" alt="UV Masterbatch" />
</figure>
<figure>
<img src="/assets/images/small/calcium.jpeg" alt="Calcium Masterbatch" />
</figure>
</div>
<h3>Color Masterbatch</h3>
<p>A color masterbatch, also known as a color concentrate, is a granule designed for coloring thermoplastics. It comprises one or more colorants combined with a polymer-specific carrier resin. The formulation of a color masterbatch is referred to as its recipe.</p>
<h3>UV Masterbatch</h3>
<p>UV masterbatches safeguard polymers from UV degradation, prevent discoloration, and enhance processability. UV stabilizer masterbatches do not absorb harmful UV radiation, ensuring excellent performance while stabilizing mechanical properties and elongation.</p>
<h3>Calcium Masterbatch</h3>
<p>Calcium carbonate masterbatch, also known as filler masterbatch, is a compound made from calcium carbonate, primary polyethylene resin, and various dispersing plastic additives. This product serves as a filler to help reduce costs, enhance productivity, and shape the final product.</p>
</div>
</section>
<section className="cta-band">
<div className="wrap cta-inner">
<div>
<h2>Looking for the right ink or masterbatch?</h2>
<p>Discuss your printing or colour requirements with the RAS Polytex team.</p>
</div>
<Link className="btn btn-light" href="/contact">Contact RAS Polytex</Link>
</div>
</section>

    </div>
  );
}
