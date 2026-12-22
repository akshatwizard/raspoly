import React from "react";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";

export function generateMetadata({ params }) {
  return pageMetadata(params, "/ppwr-compliance-bags");
}

const NAV = [
  ["Overview", "#overview"],
  ["4 Pillars", "#pillars"],
  ["Targets & Lab", "#targets"],
  ["Bag Styles", "#styles"],
];

const STATS = [
  ["Up to 100% rPP", "Exceeds 2030 (35%) & 2040 (65%) EU plastic PCR floors"],
  ["100% Mono-Material", "All-PP body, loops & thread designed for Grade A/B DfR"],
  ["EU 2025/40 Aligned", "Supports PPWR conformity & UK 30% Plastic Tax readiness"],
  ["4 MW Solar Plant", "Clean-energy & recycled-water manufacturing in India"],
];

const EARLY = [
  <>
    PPWR general rules entered into application on{" "}
    <strong>12 August 2026</strong>
  </>,
  "Eco-modulated EPR fees reward higher recyclability grades (A & B)",
  "Early rPP qualification avoids 2030 PCR resin shortages",
  "Single-polymer PP design simplifies end-of-life European sorting",
  "Backed by 15+ years of in-house Replast® recycling expertise",
];

const TIMELINE = [
  {
    date: "11 Feb 2025",
    title: "Entry into Force",
    text: "Regulation (EU) 2025/40 enters into force across all EU Member States, replacing Directive 94/62/EC.",
  },
  {
    date: "12 Aug 2026",
    title: "General Application",
    text: "Core PPWR framework applies directly; technical documentation & conformity planning underway.",
    current: true,
  },
  {
    date: "1 Jan 2030*",
    title: "PCR & Grades A–C",
    text: "Mandatory 35% PCR (non-contact) / 10% (contact non-PET); only Grades A, B or C (≥70% recyclable) allowed.",
  },
  {
    date: "1 Jan 2038",
    title: "Grades A & B Only",
    text: "Firm deadline: Grade C phased out; only packaging scoring ≥80% recyclability permitted on EU market.",
  },
  {
    date: "1 Jan 2040",
    title: "Higher PCR Targets",
    text: "Mandatory PCR rises to 65% for non-contact-sensitive plastic packaging and 25% for contact-sensitive non-PET.",
  },
];

const PILLARS = [
  {
    no: "01",
    title: "Mandatory Recycled Content (PCR / rPP)",
    text: (
      <>
        Tailored recycled polypropylene formulations at{" "}
        <strong>30%, 35%, 50%, 65%, and up to 100% rPP</strong> — engineered
        with performance stabilisers to deliver near-virgin tensile strength and
        elongation. Backed by 15+ years of in-house Replast® recycling and
        compounding expertise, helping buyers surpass both 2030 and 2040 PPWR
        floors ahead of schedule.
      </>
    ),
    tags: ["30% & 35% rPP", "50% & 65% rPP", "Up to 100% rPP"],
  },
  {
    no: "02",
    title: "Mono-Material Design for Recycling (DfR)",
    text: (
      <>
        Constructed with <strong>100% polypropylene</strong> body fabric,
        lifting loops, sewing threads, tie cords, and PP-compatible coating or
        liner options. Avoiding incompatible polymers, metal fittings, and
        non-separable additives helps bags achieve top recyclability performance
        grades (targeting Grades A & B) under PPWR Annex II.
      </>
    ),
    tags: ["100% PP Body & Loops", "PP Thread & Spouts", "Grade A/B Ready"],
  },
  {
    no: "03",
    title: "Packaging Minimisation & Weight Optimisation",
    text: (
      <>
        PPWR Article 10 requires packaging mass and volume to be reduced to the
        minimum necessary for safe performance. Our high-tenacity extruded PP
        tapes and form-stable baffle (Q-bag) designs lower polymer grammes per
        tonne transported and reduce empty space while strictly preserving{" "}
        <strong>5:1 and 6:1 safety factors</strong>.
      </>
    ),
    tags: ["High-Tenacity Tapes", "Form-Stable Q-Bags", "5:1 / 6:1 SWL"],
  },
  {
    no: "04",
    title: "EPR Eco-Modulation & Cost Advantage",
    text: (
      <>
        Across EU Member States, Extended Producer Responsibility (EPR) fees are
        eco-modulated directly against recyclability performance grades.
        Transitioning to mono-material Replast® FIBCs reduces EPR fee exposure,
        avoids market-access penalties, and delivers immediate exemption
        readiness under the{" "}
        <strong>UK Plastic Packaging Tax (≥30% recycled content)</strong>.
      </>
    ),
    tags: ["Lower EPR Fees", "UK 30% Tax Ready", "Audit Support"],
  },
];

const BENCH = [
  {
    req: "PCR Content — Non-Contact-Sensitive Plastic",
    ref: "Art. 7(1)(d) & 7(2)(d) • Standard Industrial FIBCs",
    p30: ["Min. 35% PCR", "Plant-year average per format"],
    p40: ["Min. 65% PCR", "From 1 Jan 2040"],
    sol: (
      <>
        <strong>35%, 50%, 65% & up to 100% rPP</strong> formulations available
        today with near-virgin tensile strength.
      </>
    ),
  },
  {
    req: "PCR Content — Contact-Sensitive Non-PET",
    ref: "Art. 7(1)(b) & 7(2)(b) • Sensitive PP Applications",
    p30: ["Min. 10% PCR", "Subject to food/safety rules"],
    p40: ["Min. 25% PCR", "From 1 Jan 2040"],
    sol: "Customised compliant PP structures & clean-room ISO 22000 certified manufacturing for sensitive goods.",
  },
  {
    req: "Design for Recycling (DfR) Grades",
    ref: "Art. 6 & Annex II Table 3",
    p30: ["Grades A, B or C", "≥70% recyclable (<70% restricted)"],
    p40: ["Grades A or B Only", "≥80% recyclable from 1 Jan 2038"],
    sol: (
      <>
        <strong>100% mono-material PP</strong> fabric, loops, stitching thread &
        PP-compatible coatings/liners.
      </>
    ),
  },
  {
    req: "Packaging Minimisation & Empty Space",
    ref: "Art. 10 & Art. 24",
    p30: [
      null,
      <>
        Minimised mass/volume; <strong>≤50% empty-space ratio</strong>{" "}
        (transport)
      </>,
    ],
    p40: [null, "Ongoing minimisation & reuse-system alignment"],
    sol: "High-tenacity lightweighted PP tapes & form-stable baffle (Q-bag) geometries preserving 5:1 / 6:1 SWL.",
  },
  {
    req: "Labelling & Conformity Documentation",
    ref: "Art. 12 & Art. 39 / Annex VII–VIII",
    p30: [
      null,
      <>
        Harmonised sorting labels (from <strong>Aug 2028</strong>) & EU DoC
      </>,
    ],
    p40: [null, "Digital traceability & ongoing conformity files"],
    sol: "Print-ready PP sorting symbols, batch-level rPP traceability & technical data sheets for buyer DoCs.",
  },
  {
    req: "UK Plastic Packaging Tax (Complementary)",
    ref: "UK Export Market Alignment",
    p30: ["≥30% Recycled Plastic", "Required for tax exemption"],
    p40: [null, "Maintains UK & EU dual-market readiness"],
    sol: (
      <>
        Standard <strong>30%+ and 35%+ rPP</strong> export grades simplify
        unified UK + EU bulk-bag procurement.
      </>
    ),
  },
];

const CHECKLIST = [
  [
    "Batch-Level rPP Traceability:",
    "Material input logs linking recycled PP blend ratios to finished lot numbers.",
  ],
  [
    "Polymer & Fabric Lab Testing:",
    "Melt Flow Index (MFI), tape denier, tensile strength, elongation, and UV stability verification.",
  ],
  [
    "Top-Lift & Safety Factor Checks:",
    "Safe Working Load (SWL) validation to 5:1 (single-trip) and 6:1 (multi-trip) industrial standards.",
  ],
  [
    "EU Declaration of Conformity Support:",
    "Technical specification packs, material composition breakdowns, and harmonised sorting-symbol print readiness.",
  ],
];

const STYLES = [
  "Circular / Tubular Bags",
  "U-Panel Bags",
  "4-Panel Bags",
  "Baffle / Q-Bags",
  "Conductive / Dissipative (On Request)",
  "PP-Compatible Liners",
];
const SECTORS = [
  "Chemicals & Petrochemicals",
  "Minerals & Construction",
  "Agriculture & Animal Feed",
  "Polymers, Resins & Recycling",
  "Industrial Powders & Granules",
];
const CREDS = [
  "ISO 9001",
  "ISO 14001",
  "ISO 22000",
  "ZED Bronze",
  "IFIBCA Member",
  "AEO Certified",
  "One Star Export House",
  "4 MW Solar Power",
  "Recycled Water Plant",
];
const AUDIT = [
  "Technical Spec Sheets",
  "Lot Traceability Logs",
  "DoC Data Support",
  "Harmonised Print Layout",
];

function Tags({ items }) {
  return (
    <ul className="pw-tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <div className="pw">
      <div className="container">
        <ul className="pw-nav" aria-label="On this page">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <header className="pw-hero" id="overview">
          <div className="pw-hero__top">
            <span className="pw-chip">
              Regulation (EU) 2025/40 • European Export Ready
            </span>
            <img
              className="pw-hero__logo"
              src="/assets/images/logo/replast-logo.png"
              alt="Replast"
              width="150"
              height="51"
            />
          </div>
          <h1 className="pw-h1">
            EU PPWR Regulation-Compliant FIBC Bags —{" "}
            <span>Future-Proof Bulk Packaging</span>
          </h1>
          <p className="pw-hero__text">
            Engineered by RAS Polytex’s Replast® division for European importers
            and industrial bulk-bag buyers, our mono-material recycled
            polypropylene FIBCs are built to meet the EU Packaging and Packaging
            Waste Regulation (<strong>Regulation (EU) 2025/40</strong>) —
            combining mandatory recycled content readiness, high recyclability
            grades, and near-virgin 5:1 / 6:1 mechanical strength.
          </p>
          <div className="pw-hero__btns">
            <Link href="/contact" className="pw-btn pw-btn--solid">
              Request PPWR Sample &amp; Spec Sheet
            </Link>
            <a href="#targets" className="pw-btn pw-btn--ghost">
              View 2030 &amp; 2040 Targets
            </a>
          </div>
          <ul className="pw-stats">
            {STATS.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </header>

        <section className="pw-sec">
          <p className="pw-eyebrow">Regulatory Landscape</p>
          <h2 className="pw-h2">What EU PPWR Means for European Bulk-Bag Buyers</h2>
          <p className="pw-intro">
            Published in January 2025 and directly applicable across all EU
            Member States since 12 August 2026, Regulation (EU) 2025/40
            transforms recyclability and recycled plastic content from voluntary
            pledges into mandatory conditions for placing industrial packaging
            on the European market.
          </p>
          <div className="pw-two">
            <div>
              <p>
                Every FIBC bulk bag placed on the EU market — whether empty or
                filled with imported chemicals, minerals, polymers, or
                agricultural goods — must transition towards{" "}
                <strong>Design for Recycling (DfR)</strong>, verified{" "}
                <strong>post-consumer recycled (PCR)</strong> content, minimised
                polymer weight, and harmonised sorting labels supported by an EU
                Declaration of Conformity.
              </p>
              <p>
                At RAS Polytex, our dedicated Replast® recycling and compounding
                infrastructure gives European customers an immediate head start.
                Rather than waiting for 2030 supply bottlenecks, buyers can
                qualify mono-material rPP bulk bags today while lowering
                Extended Producer Responsibility (EPR) fees and meeting the
                complementary <strong>UK Plastic Packaging Tax</strong> (≥30%
                recycled plastic) threshold.
              </p>
            </div>
            <aside className="pw-early">
              <h3>Why Importers Qualify Early</h3>
              <ul>
                {EARLY.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="pw-timeline">
            <div className="pw-timeline__head">
              <h3>EU PPWR (Regulation (EU) 2025/40) Compliance Timeline</h3>
              <span>Key milestones for industrial plastic packaging &amp; FIBCs</span>
            </div>
            <ol className="pw-timeline__list">
              {TIMELINE.map((t) => (
                <li key={t.date} className={t.current ? "is-current" : undefined}>
                  <time>{t.date}</time>
                  <strong>{t.title}</strong>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
            <p className="pw-note">
              *Additional milestones: Harmonised material &amp; sorting labelling
              applies from <strong>12 August 2028</strong> (or 24 months after
              the Commission implementing act); <strong>1 January 2035</strong>{" "}
              adds “recycled-at-scale” (RaS) criteria alongside DfR. 2030 PCR
              &amp; DfR dates are subject to Commission delegated/implementing
              act timelines where later.
            </p>
          </div>
        </section>

        <section className="pw-sec" id="pillars">
          <p className="pw-eyebrow">How RAS Polytex Delivers Compliance</p>
          <h2 className="pw-h2">Four Pillars of PPWR-Ready FIBC Engineering</h2>
          <p className="pw-intro">
            Our vertically integrated Varanasi facilities align polymer
            formulation, mono-material construction, and weight-optimised weaving
            with every core pillar of Regulation (EU) 2025/40.
          </p>

          <div className="pw-feature">
            <div className="pw-feature__media">
              <span className="pw-chip pw-chip--float">Mono-Material Export Ready</span>
              <img
                src="/assets/images/about/ppwr-green-fibc.webp"
                alt="PPWR compliant black FIBC bag with green lifting loops"
                width="600"
                height="672"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="pw-feature__body">
              <p className="pw-eyebrow">Engineered for Circularity &amp; Load Security</p>
              <h3>Clean Mono-Material rPP Bulk Bags Built for European Logistics</h3>
              <p>
                From raw recycled polypropylene compounding to circular weaving
                and final stitching, every Replast® PPWR-compliant FIBC is
                engineered to perform reliably on European Euro-pallets and
                automated filling lines — then re-enter the polypropylene
                recycling stream without costly multi-material separation.
              </p>
              <p className="pw-eyebrow pw-eyebrow--dark">Key Export Advantages</p>
              <ul className="pw-bullets">
                <li>Consistent bright white or natural woven finish with clean print legibility</li>
                <li>All-polypropylene components designed to maximise DfR recyclability scores</li>
                <li>Customised dimensions, spouts, and baffle geometries for optimal container fill</li>
              </ul>
            </div>
          </div>

          <div className="pw-cards">
            {PILLARS.map((p) => (
              <article className="pw-card" key={p.no}>
                <h3>
                  <span className="pw-no">{p.no}</span>
                  {p.title}
                </h3>
                <p>{p.text}</p>
                <Tags items={p.tags} />
              </article>
            ))}
          </div>
        </section>

        <section className="pw-sec" id="targets">
          <p className="pw-eyebrow">Regulatory Benchmarks &amp; Verification</p>
          <h2 className="pw-h2">EU PPWR Targets vs. RAS Polytex Replast® Solutions</h2>
          <p className="pw-intro">
            A direct mapping of Regulation (EU) 2025/40 obligations for plastic
            industrial packaging against RAS Polytex’s current production and
            testing capabilities.
          </p>

          <div className="pw-table" role="table" aria-label="PPWR targets versus Replast solutions">
            <div className="pw-tr pw-tr--head" role="row">
              <div role="columnheader">PPWR Requirement</div>
              <div role="columnheader">2030 Benchmark</div>
              <div role="columnheader">2038 / 2040 Benchmark</div>
              <div role="columnheader">RAS Polytex Replast® Solution</div>
            </div>
            {BENCH.map((b) => (
              <div className="pw-tr" role="row" key={b.req}>
                <div role="cell" className="pw-td-req">
                  <strong>{b.req}</strong>
                  <small>{b.ref}</small>
                </div>
                <div role="cell" data-label="2030 Benchmark">
                  {b.p30[0] && <span className="pw-pill">{b.p30[0]}</span>}
                  <span>{b.p30[1]}</span>
                </div>
                <div role="cell" data-label="2038 / 2040 Benchmark">
                  {b.p40[0] && <span className="pw-pill">{b.p40[0]}</span>}
                  <span>{b.p40[1]}</span>
                </div>
                <div role="cell" data-label="RAS Polytex Replast® Solution">
                  {b.sol}
                </div>
              </div>
            ))}
          </div>

          <div className="pw-feature pw-feature--lab">
            <div className="pw-feature__media">
              <span className="pw-chip pw-chip--float">In-House QC &amp; Traceability</span>
              <img
                src="/assets/images/about/ppwr-lab.webp"
                alt="Fabric strip under test in a tensile testing machine"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="pw-feature__body">
              <p className="pw-eyebrow">Verified Strength &amp; Audit-Ready Documentation</p>
              <h3>In-House Testing Lab &amp; Compliance Documentation</h3>
              <p>
                Regulatory compliance only succeeds when every bag performs
                faultlessly under load and every shipment carries verifiable
                material records. Our Varanasi quality-control laboratory tests
                every production batch from resin pellet to finished FIBC.
              </p>
              <p className="pw-eyebrow pw-eyebrow--dark">Quality &amp; Traceability Checklist</p>
              <ul className="pw-bullets">
                {CHECKLIST.map(([b, t]) => (
                  <li key={b}>
                    <strong>{b}</strong> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pw-sec" id="styles">
          <p className="pw-eyebrow">Product Range &amp; Credentials</p>
          <h2 className="pw-h2">PPWR-Ready Bag Styles, Export Sectors &amp; Plant Credentials</h2>
          <p className="pw-intro">
            Every FIBC configuration can be tailored for mono-material
            recyclability and your target rPP percentage, manufactured inside our
            solar-powered, export-certified Indian facilities.
          </p>
          <div className="pw-grid2">
            <article className="pw-card">
              <p className="pw-eyebrow">Eligible FIBC Configurations</p>
              <h3>Full Range of PPWR-Ready Bulk Bag Styles</h3>
              <p>
                Customisable dimensions, filling/discharge spouts, lifting loop
                designs, and clean mono-material PP construction to fit automated
                European filling and emptying lines.
              </p>
              <Tags items={STYLES} />
            </article>
            <article className="pw-card">
              <p className="pw-eyebrow">European Export Sectors</p>
              <h3>Built for Demanding Industrial Supply Chains</h3>
              <p>
                Supporting European importers, distributors, and processors with
                reliable bulk packaging engineered for high-volume industrial
                handling and circular end-of-life recovery.
              </p>
              <Tags items={SECTORS} />
            </article>
            <article className="pw-card pw-card--green">
              <p className="pw-eyebrow">Verified Company &amp; Eco-Plant Credentials</p>
              <h3>Certified Quality &amp; Clean-Energy Manufacturing</h3>
              <p>
                Across our four Indian manufacturing locations and 1M+ sq. ft.
                facility, RAS Polytex pairs international management standards
                with low-carbon renewable energy and water stewardship.
              </p>
              <Tags items={CREDS} />
            </article>
            <article className="pw-card">
              <p className="pw-eyebrow">Third-Party Verification &amp; Audit Support</p>
              <h3>Documentation for European Importer Audits</h3>
              <p>
                We collaborate closely with European buyers to align material
                specifications, recycled content declarations, and harmonised
                print artwork with evolving EU PPWR delegated and implementing
                acts.
              </p>
              <Tags items={AUDIT} />
            </article>
          </div>
        </section>

        <section className="pw-final">
          <div className="pw-final__text">
            <h2>Ready to Transition Your European FIBC Supply to PPWR Compliance?</h2>
            <p>
              Share your target rPP percentage, Safe Working Load, bag
              dimensions, and European destination market. Our Replast®
              technical team will prepare a customised PPWR specification sheet,
              compliance checklist, and sample quotation.
            </p>
            <div className="pw-hero__btns">
              <a href="mailto:sales@raspoly.com" className="pw-btn pw-btn--solid">
                Email sales@raspoly.com
              </a>
              <a href="tel:+919236992823" className="pw-btn pw-btn--ghost">
                Call +91 92369 92823
              </a>
            </div>
          </div>
          <address className="pw-contact">
            <div className="pw-contact__head">
              <strong>RAS POLYTEX PVT. LTD.</strong>
              <img
                src="/assets/images/logo/replast-logo.png"
                alt="Replast"
                width="110"
                height="37"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p>
              <b>Email:</b> <a href="mailto:sales@raspoly.com">sales@raspoly.com</a>
            </p>
            <p>
              <b>Phone / WhatsApp:</b> <a href="tel:+919236992823">+91 92369 92823</a>
            </p>
            <p>
              <b>Landline:</b> <a href="tel:+915422205200">+91 542-2205200</a>
            </p>
            <p>
              <b>Office:</b> B-Block, 8th Floor, Vinayak Plaza, Maldahiya
              Crossing, Varanasi – 221002, UP, India
            </p>
            <p>
              <b>Website:</b> www.raspoly.com
            </p>
          </address>
        </section>

        <p className="pw-legal">
          © 2026 RAS Polytex Pvt. Ltd. | Replast® EU PPWR Regulation-Compliant
          FIBC Bags | Aligned with Regulation (EU) 2025/40; specifications
          customisable to buyer requirements.
        </p>
      </div>
    </div>
  );
}
