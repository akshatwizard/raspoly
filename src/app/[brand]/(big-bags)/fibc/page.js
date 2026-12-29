import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/fibc");
}

// FIBC overview with construction variants (client content, Dec 2026).
export default function page() {
  return (
    <div className="fx">
<section className="hero" aria-labelledby="hero-title">
<div className="wrap">
<div className="hero-grid">
<div>
<p className="eyebrow">Big Bags / FIBC</p>
<h1 id="hero-title">FIBC Bags — Construction & Variants</h1>
<p className="what-label" id="what-are-fibc">What are FIBC bags?</p>
<p className="hero-lead">Flexible Intermediate Bulk Containers — also called jumbo bags, bulk bags or big bags — are heavy-duty woven polypropylene industrial containers. They are engineered to store and transport dry flowable goods such as chemicals, minerals, food grains and construction materials, typically handling 500 to 2,000+ kg safely and economically.</p>
<ul className="chips" aria-label="Specification highlights">
<li>ISO 9001 · 14001 · 22000</li>
<li>AENOR Recycled PP</li>
<li>SWL 500–2,000+ kg</li>
<li>SF 5:1 / 6:1</li>
<li>Custom OEM</li>
</ul>
<div className="cta-row">
<Link className="btn btn-primary" href="/contact">Request a Quotation</Link>
<a className="btn btn-ghost" href="#fabric">Explore the Variants</a>
</div>
</div>
<div className="hero-media">
<figure>
<img src="/assets/images/FIBC/fibc-hero-v2.webp" alt="RAS Polytex FIBC bulk bags on pallets at a port, ready for shipment" width="1280" height="960" fetchPriority="high" />
</figure>
<div className="hero-badge">
<strong>Six construction choices</strong>
<span>Fabric, stitching, folds, inlet, discharge and loops</span>
</div>
</div>
</div>
</div>
</section>
<nav className="jump" aria-label="Variant sections">
<div className="wrap jump-inner">
<span className="jump-label">Jump to</span>
<a href="#fabric"><span className="n">1</span> Fabric</a>
<a href="#stitching"><span className="n">2</span> Stitching</a>
<a href="#folds"><span className="n">3</span> Folds</a>
<a href="#inlet"><span className="n">4</span> Inlet</a>
<a href="#discharge"><span className="n">5</span> Discharge</a>
<a href="#loops"><span className="n">6</span> Loops</a>
</div>
</nav>
<section className="variant" id="fabric" aria-labelledby="fabric-title">
<div className="wrap">
<div className="section-head">
<div className="sec-num" aria-hidden="true">01</div>
<div>
<p className="kicker">Variant 1</p>
<h2 id="fabric-title">Type of Fabric</h2>
<p>The fabric decides breathability, moisture protection, electrostatic behaviour and recycled content.</p>
</div>
</div>
<div className="cards">
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fabric-1-v2.webp" alt="Uncoated (Breathable) PP Fabric" loading="lazy" decoding="async" /></div>
<h3>Uncoated (Breathable) PP Fabric</h3>
<p>Allows air and moisture to circulate through the weave, so the contents can breathe.</p>
<span className="best"><b>Best for</b> Agricultural produce, dry aggregates, non-hygroscopic goods</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fabric-2-v2.webp" alt="Coated / Laminated PP Fabric" loading="lazy" decoding="async" /></div>
<h3>Coated / Laminated PP Fabric</h3>
<p>A polypropylene lamination, inside or outside, adds a moisture barrier and sift resistance.</p>
<span className="best"><b>Best for</b> Fine powders, cement, resins, hygroscopic materials</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fabric-3-v2.webp" alt="Ventilated PP Fabric" loading="lazy" decoding="async" /></div>
<h3>Ventilated PP Fabric</h3>
<p>Woven with breathable vertical vent strips or mosquito-mesh panels for airflow around the product.</p>
<span className="best"><b>Best for</b> Potatoes, onions, firewood, moisture-sensitive produce</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fabric-4-v2.webp" alt="Conductive & Anti-Static Fabrics (Type B, C & D)" loading="lazy" decoding="async" /></div>
<h3>Conductive & Anti-Static Fabrics (Type B, C & D)</h3>
<p>Built for electrostatic safety where flammable or combustible dust is present. Type B has a low breakdown voltage, Type C uses interwoven conductive threads that must be grounded, and Type D is static-dissipative without grounding.</p>
<span className="best"><b>Best for</b> Flammable or combustible dust environments</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fabric-5-v2.webp" alt="Food-Grade & UV-Stabilized Fabric" loading="lazy" decoding="async" /></div>
<h3>Food-Grade & UV-Stabilized Fabric</h3>
<p>Virgin polypropylene produced under cleanroom and ISO 22000 hygiene controls, with optional UV stabilization for outdoor storage.</p>
<span className="best"><b>Best for</b> Food ingredients and bags stored outdoors</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fabric-6-v2.webp" alt="Recycled PP Fabric (AENOR Certified)" loading="lazy" decoding="async" /></div>
<h3>Recycled PP Fabric (AENOR Certified)</h3>
<p>High-strength recycled polypropylene fabric that supports EU sustainability goals and PPWR compliance.</p>
<span className="best"><b>Best for</b> Buyers specifying recycled content</span>
</article>
</div>
</div>
</section>
<section className="variant band" id="stitching" aria-labelledby="stitch-title">
<div className="wrap">
<div className="section-head">
<div className="sec-num" aria-hidden="true">02</div>
<div>
<p className="kicker">Variant 2</p>
<h2 id="stitch-title">Type of Stitching (Seams)</h2>
<p>Seam construction controls strength and how well fine powders stay inside the bag.</p>
</div>
</div>
<div className="cards five">
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/stitching-1-v2.webp" alt="Standard Overlock + Safety Stitch" loading="lazy" decoding="async" /></div>
<h3>Standard Overlock + Safety Stitch</h3>
<p>A high-strength industrial seam that combines overlock edge binding with a chain safety stitch.</p>
<span className="best"><b>Best for</b> Standard dry granular loads</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/stitching-2-v2.webp" alt="Single Sift-Proof (Dust-Proof) Seam" loading="lazy" decoding="async" /></div>
<h3>Single Sift-Proof (Dust-Proof) Seam</h3>
<p>A single filler cord or non-woven felt strip is built into the seam to stop fine powders leaking out.</p>
<span className="best"><b>Best for</b> Fine powders that sift through plain seams</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/stitching-3-v2.webp" alt="Double / Triple Sift-Proof Seam" loading="lazy" decoding="async" /></div>
<h3>Double / Triple Sift-Proof Seam</h3>
<p>Two or three layers of filler cord or felt seal the vertical and base seams.</p>
<span className="best"><b>Best for</b> Ultra-fine powders, flour, pigments, chemicals</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/stitching-4-v2.webp" alt="Flat / Chain Stitch & Hemmed Top Stitch" loading="lazy" decoding="async" /></div>
<h3>Flat / Chain Stitch & Hemmed Top Stitch</h3>
<p>Clean, reinforced edge finishing along the top of the bag.</p>
<span className="best"><b>Best for</b> Open-top bags, duffle skirts, spout attachments</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/stitching-5-v2.webp" alt="Heavy-Duty Loop Reinforcement Stitching" loading="lazy" decoding="async" /></div>
<h3>Heavy-Duty Loop Reinforcement Stitching</h3>
<p>Cross-box and bar-tack stitching secures the lifting loops to the bag body.</p>
<span className="best"><b>Best for</b> 5:1 and 6:1 safety factors</span>
</article>
</div>
</div>
</section>
<section className="variant" id="folds" aria-labelledby="folds-title">
<div className="wrap">
<div className="section-head">
<div className="sec-num" aria-hidden="true">03</div>
<div>
<p className="kicker">Variant 3</p>
<h2 id="folds-title">Types of FIBC Folds</h2>
<p>Common ways to fold empty FIBC bags for compact handling, storage and dispatch. The exact fold depends on bag construction and the customer's packing line.</p>
</div>
</div>
<div className="cards">
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fold-1-v2.webp" alt="Flat Fold" loading="lazy" decoding="async" /></div>
<h3>Flat Fold</h3><p>The empty bag is laid flat with its panels aligned, creating a low-profile pack for stacking and storage.</p><span className="best"><b>Best for</b> Simple palletising and storage</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fold-2-v2.webp" alt="Accordion / Side-Gusset Fold" loading="lazy" decoding="async" /></div>
<h3>Accordion / Side-Gusset Fold</h3><p>The sides fold inward along the gussets so the bag forms a compact, layered bundle.</p><span className="best"><b>Best for</b> Gusseted bags and compact packing</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fold-3-v2.webp" alt="Butterfly Fold" loading="lazy" decoding="async" /></div>
<h3>Butterfly Fold</h3><p>The bag panels are folded inward in stages, bringing the sides toward the centre to create a neat, compact bundle.</p><span className="best"><b>Best for</b> Neat, space-saving dispatch packs</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fold-4-v2.webp" alt="Layered Fold" loading="lazy" decoding="async" /></div>
<h3>Layered Fold</h3><p>The bag is folded over itself in broad layers to reduce its packed height and keep the panels together.</p><span className="best"><b>Best for</b> Bulk packing and warehouse handling</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fold-5-v2.webp" alt="Cross Fold" loading="lazy" decoding="async" /></div>
<h3>Cross Fold</h3><p>The flattened bag is folded across its width to make a smaller rectangular pack for handling.</p><span className="best"><b>Best for</b> Compact bundles for shipment</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/fold-6-v2.webp" alt="Compact Bale Pack" loading="lazy" decoding="async" /></div>
<h3>Compact Bale Pack</h3><p>Folded bags are aligned and secured into a compact bale or pallet-ready stack according to the dispatch method.</p><span className="best"><b>Best for</b> Export shipping and inventory control</span>
</article>
</div>
<p className="fold-note" style={{ margin: "18px 0 0", color: "#596176", fontSize: "13px" }}>Note: Fold names and packing methods can vary by customer, bag design and packing equipment. Confirm the preferred fold with the RAS Polytex team when ordering.</p>
</div>
</section>
<section className="variant band" id="inlet" aria-labelledby="inlet-title">
<div className="wrap">
<div className="section-head">
<div className="sec-num" aria-hidden="true">04</div>
<div>
<p className="kicker">Variant 4</p>
<h2 id="inlet-title">Types of Inlet (Top / Filling Options)</h2>
<p>The top decides how the bag is filled and how well the contents are covered afterwards.</p>
</div>
</div>
<div className="cards five">
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/inlet-1-v2.webp" alt="Open Top (with Hem)" loading="lazy" decoding="async" /></div>
<h3>Open Top (with Hem)</h3>
<p>A wide, unobstructed opening with a reinforced hemmed rim for fast bulk loading.</p>
<span className="best"><b>Best for</b> Aggregates, scrap, coarse goods</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/inlet-2-v2.webp" alt="Duffle Top (Skirt Top)" loading="lazy" decoding="async" /></div>
<h3>Duffle Top (Skirt Top)</h3>
<p>A full-width lightweight fabric skirt with a tie cord. It opens wide for filling and ties shut to protect contents from dust and weather.</p>
<span className="best"><b>Best for</b> Wide filling with dust and weather cover</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/inlet-3-v2.webp" alt="Filling Spout (Top Spout)" loading="lazy" decoding="async" /></div>
<h3>Filling Spout (Top Spout)</h3>
<p>A cylindrical fabric chute tailored to filling hoppers for clean, controlled loading.</p>
<span className="best"><b>Best for</b> Dust-free loading of powders and granules</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/inlet-4-v2.webp" alt="Conical Top" loading="lazy" decoding="async" /></div>
<h3>Conical Top</h3>
<p>A tapered top funnel that accommodates overfill or mounding of lightweight or bulky products, and still closes neatly.</p>
<span className="best"><b>Best for</b> Lightweight or bulky products that mound</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/inlet-5-v2.webp" alt="Flap Top" loading="lazy" decoding="async" /></div>
<h3>Flap Top</h3>
<p>A single hinged top cover flap with tie cords for quick coverage.</p>
<span className="best"><b>Best for</b> Coarse or solid materials</span>
</article>
</div>
</div>
</section>
<section className="variant" id="discharge" aria-labelledby="discharge-title">
<div className="wrap">
<div className="section-head">
<div className="sec-num" aria-hidden="true">05</div>
<div>
<p className="kicker">Variant 5</p>
<h2 id="discharge-title">Type of Discharge (Bottom Options)</h2>
<p>The bottom decides how the bag is emptied, and how completely difficult products flow out.</p>
</div>
</div>
<div className="cards five">
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/discharge-1-v2.webp" alt="Flat / Closed Bottom" loading="lazy" decoding="async" /></div>
<h3>Flat / Closed Bottom</h3>
<p>A solid stitched base with no outlet. The bag is emptied by inverting it or slitting it from below.</p>
<span className="best"><b>Best for</b> One-way construction and waste applications</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/discharge-2-v2.webp" alt="Standard Discharge Spout" loading="lazy" decoding="async" /></div>
<h3>Standard Discharge Spout</h3>
<p>A cylindrical bottom chute with a tie cord for controlled emptying into hoppers or silos.</p>
<span className="best"><b>Best for</b> Controlled, dust-minimised emptying</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/discharge-3-v2.webp" alt="Discharge Spout with Petal / Star / Iris Closure" loading="lazy" decoding="async" /></div>
<h3>Discharge Spout with Petal / Star / Iris Closure</h3>
<p>A protective petal flap, star closure or iris safety cover over the spout adds sift-proofing and allows safe remote untying.</p>
<span className="best"><b>Best for</b> Extra sift-proofing and remote discharge</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/discharge-4-v2.webp" alt="Full-Open Discharge (Bottom Duffle / Skirt)" loading="lazy" decoding="async" /></div>
<h3>Full-Open Discharge (Bottom Duffle / Skirt)</h3>
<p>A full-width bottom skirt that opens completely for rapid gravity discharge.</p>
<span className="best"><b>Best for</b> Coarse or bridging materials</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/discharge-5-v2.webp" alt="Conical Bottom with Discharge Spout" loading="lazy" decoding="async" /></div>
<h3>Conical Bottom with Discharge Spout</h3>
<p>A tapered funnel base paired with a discharge spout for smooth, complete emptying.</p>
<span className="best"><b>Best for</b> Sticky or low-flow powders</span>
</article>
</div>
</div>
</section>
<section className="variant band" id="loops" aria-labelledby="loops-title">
<div className="wrap">
<div className="section-head">
<div className="sec-num" aria-hidden="true">06</div>
<div>
<p className="kicker">Variant 6</p>
<h2 id="loops-title">Types of Loops (Lifting Options)</h2>
<p>Loop style is matched to the forklift, crane or port handling the bag will see.</p>
</div>
</div>
<div className="cards">
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/loop-1-v2.webp" alt="Standard Corner Loops" loading="lazy" decoding="async" /></div>
<h3>Standard Corner Loops</h3>
<p>Four loops sewn into the vertical corner seams. The global standard for 4-point forklift or crane lifting.</p>
<span className="best"><b>Best for</b> Standard 4-point forklift or crane lifts</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/loop-2-v2.webp" alt="Cross-Corner Loops" loading="lazy" decoding="async" /></div>
<h3>Cross-Corner Loops</h3>
<p>Loops stitched diagonally across each corner so they stay open and upright.</p>
<span className="best"><b>Best for</b> Quick single-operator forklift pickup</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/loop-3-v2.webp" alt="Single-Loop & Two-Loop FIBCs" loading="lazy" decoding="async" /></div>
<h3>Single-Loop & Two-Loop FIBCs</h3>
<p>Lifting loops formed directly from the bag body fabric. Economical and fast for crane hooks or multi-bag forklift handling.</p>
<span className="best"><b>Best for</b> Crane hooks and multi-bag handling</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/loop-4-v2.webp" alt="Tunnel Lift Loops (Sleeve Loops)" loading="lazy" decoding="async" /></div>
<h3>Tunnel Lift Loops (Sleeve Loops)</h3>
<p>Fabric sleeves sewn along two opposite top sides so forklift forks slide straight through without manual loop hooking.</p>
<span className="best"><b>Best for</b> Forklift handling without hooking loops</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/loop-5-v2.webp" alt="Stevedore Straps" loading="lazy" decoding="async" /></div>
<h3>Stevedore Straps</h3>
<p>Heavy-duty webbing straps linking adjacent corner loops for single-hook crane lifting.</p>
<span className="best"><b>Best for</b> Single-hook crane or port and vessel loading</span>
</article>
<article className="card">
<div className="diagram"><img src="/assets/images/FIBC/variants/loop-6-v2.webp" alt="Auxiliary / Bottom Discharge Loops" loading="lazy" decoding="async" /></div>
<h3>Auxiliary / Bottom Discharge Loops</h3>
<p>Extra loops sewn on the base or sides to assist with safe tilting, inverting or stabilising during discharge.</p>
<span className="best"><b>Best for</b> Tilting, inverting or stabilising the bag</span>
</article>
</div>
</div>
</section>
<section className="cta-band" aria-labelledby="cta-title">
<div className="wrap cta-inner">
<div>
<h2 id="cta-title">Not Sure Which FIBC Variant Fits Your Product?</h2>
<p>Share your material, load weight, and filling/discharge setup — we'll recommend the right specification and send a container-load quote.</p>
</div>
<div className="cta-row">
<Link className="btn btn-light" href="/contact">Request a Quotation</Link>
<a className="btn btn-outline-light" href="mailto:sales@raspoly.com">sales@raspoly.com</a>
</div>
</div>
</section>

    </div>
  );
}
