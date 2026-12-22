import React from "react";
import { getBrand } from "@/config/getBrand";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/recycle-bags");
}


const STEPS = [
  {
    no: "01",
    title: "Responsible Sourcing",
    text: "Every recycled bag begins with what others throw away. We source post-consumer and post-industrial polypropylene waste, such as used woven sacks, FIBC jumbo bags, packaging film and production off-cuts, through a network of authorised collectors, aggregators and industrial partners. Each incoming lot is inspected on arrival for material type, colour and contamination. It is then recorded, so its origin can be traced through the whole process. Keeping polypropylene out of landfills and open burning turns a waste problem into a dependable raw-material stream.",
    images: [
      { src: "/assets/images/about/recycle-step-1.webp", alt: "Waste material receiving bays", w: 900, h: 822 },
    ],
  },
  {
    no: "02",
    title: "Segregation & Cleaning",
    text: "Collected material is sorted by polymer grade, colour and condition. Anything that isn't PP, such as paper labels, other plastics, metal and dirt, is removed. The sorted PP is shredded into small flakes and washed in several stages to strip away dust, residues and leftover labels. The flakes are then dried to the right moisture level before moving on. Clean, dry, consistent input is what decides the strength and finish of the final bag.",
    images: [
      { src: "/assets/images/about/recycle-step-2.webp", alt: "Workers sorting collected bags", w: 900, h: 506 },
    ],
  },
  {
    no: "03",
    title: "Regranulation",
    text: "The clean flakes are fed into an extruder and melted at a controlled temperature. The molten polymer passes through fine mesh filters that hold back any remaining impurities. It is then cut into uniform recycled PP granules. Each batch is checked for melt flow, colour and cleanliness before it is released. That way it runs predictably on our production lines.",
    images: [
      { src: "/assets/images/about/recycle-step-3.webp", alt: "Recycled polypropylene granules", w: 900, h: 506 },
    ],
  },
  {
    no: "04",
    title: "Extrusion & Bag Making",
    text: "The recycled granules, with additives such as UV stabilisers where needed, are extruded into flat tapes. The tapes are stretched for strength and woven into fabric on circular looms. The fabric is coated or laminated if required, then printed, cut and stitched into PP woven bags and FIBC jumbo bags to each customer's specification. Every finished bag is inspected for size, strength and stitching quality before dispatch. This closes the loop and gives used plastic a new, useful life.",
    images: [
      { src: "/assets/images/about/recycle-step-4.webp", alt: "Pallet of finished recycled polypropylene bags", w: 900, h: 600 },
      { src: "/assets/images/about/recycled-black-bag.webp", alt: "Black recycled polypropylene FIBC bag", w: 750, h: 750 },
    ],
  },
];

const PATHS = {
  box: "M20 2H4c-1 0-2 1-2 2v3.01c0 .72.43 1.34 1 1.69V20c0 1.1 1.1 2 2 2h14c.9 0 2-.9 2-2V8.7c.57-.35 1-.97 1-1.69V4c0-1-1-2-2-2zm-5 12H9v-2h6v2zm5-7H4V4l16-.02V7z",
  leaf: "M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z",
  building: "M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z",
  flask: "M7 2v2h1v5.3L3.4 18.5C2.8 19.7 3.7 21 5 21h14c1.3 0 2.2-1.3 1.6-2.5L16 9.3V4h1V2H7zm3 2h4v6l1.6 3H8.4L10 10V4z",
  truck: "M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
  sync: "M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8A5.87 5.87 0 016 12c0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z",
  shield: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z",
  tune: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
};

const APPLICATIONS = [
  ["box", "Industrial Packaging"],
  ["leaf", "Agricultural Products"],
  ["building", "Construction & Building Materials"],
  ["flask", "Chemicals & Minerals"],
  ["truck", "Bulk Material Storage & Transportation"],
];

const FEATURES = [
  ["sync", "Made from 100% Recycled PP"],
  ["shield", "Reliable Strength and Performance"],
  ["tune", "Customised Bag Sizes and Specifications"],
  ["leaf", "Sustainable Packaging Solution"],
];

function Icon({ name }) {
  return (
    <span className="ppwr-ico" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={PATHS[name]} />
      </svg>
    </span>
  );
}

function PpwrSheet({ company }) {
  return (
    <div className="ppwr-sheet">
      <div className="ppwr-head">
        <div>
          <span className="ppwr-badge" aria-hidden="true">
            <b>100%</b>
            <span>RECYCLED PP</span>
          </span>
          <h2 className="ppwr-title">
            PPWR Regulation
            <br />
            Compliant Bags
          </h2>
          <p className="ppwr-sub">Bags made from 100% recycled PP</p>
        </div>
        <img
          className="ppwr-bag"
          src="/assets/images/about/ppwr-green-fibc.webp"
          alt="Black FIBC bulk bag with green loops"
          width="600"
          height="672"
          loading="lazy"
        />
      </div>

      <div className="ppwr-cert">
        <div>
          <img
            src="/assets/images/logo/replast-logo.png"
            alt="Replast"
            width="490"
            height="167"
            loading="lazy"
          />
        </div>
        <div className="ppwr-aenor">
          <span className="ppwr-aenor-mark" aria-hidden="true">
            N
          </span>
          <small>AENOR</small>
        </div>
        <div>
          <h3>AENOR Certified</h3>
          <p>
            100% recycled PP packaging solutions backed by AENOR certification.
          </p>
        </div>
      </div>

      <div className="ppwr-about">
        <h3 className="ppwr-h">About Replast</h3>
        <p>
          Replast is the recycled PP packaging range of {company}, focused on
          converting recycled polypropylene into durable and reliable packaging
          bags.
        </p>
      </div>

      <div className="ppwr-panels">
        <div className="ppwr-panel">
          <h3 className="ppwr-h">Main Applications</h3>
          <ul>
            {APPLICATIONS.map(([icon, label]) => (
              <li key={label}>
                <Icon name={icon} />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="ppwr-panel">
          <h3 className="ppwr-h">Key Features</h3>
          <ul>
            {FEATURES.map(([icon, label]) => (
              <li key={label}>
                <Icon name={icon} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function page({ params }) {
  const company = getBrand(params).companyName;

  return (
    <>
      <section className="sectionContainer pb-0">
        <div className="container">
          <div className="row align-items-center row-gap-4 bg-light p-4 p-lg-5 rounded-4">
            <div className="col-lg-7 col-12">
              <img loading="lazy" decoding="async"
                src="/assets/images/logo/replast-logo.png"
                alt="Replast"
                width="490"
                height="167"
                style={{ width: "230px", maxWidth: "70%", height: "auto", display: "block", marginBottom: "18px" }}
              />
              <span
                style={{
                  display: "inline-block",
                  background: "#233382",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  padding: "6px 14px",
                  borderRadius: "30px",
                }}
              >
                100% RECYCLED PP CONTENT
              </span>
              <div
                style={{
                  color: "#2e7d32",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "2px",
                  margin: "18px 0 10px",
                }}
              >
                CERTIFIED SUSTAINABLE PACKAGING
              </div>
              <h1
                style={{
                  fontSize: "clamp(28px, 4vw, 44px)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  color: "#222",
                  marginBottom: "22px",
                }}
              >
                Sustainable Packaging with
                <br />
                <strong style={{ color: "#233382" }}>
                  RECYCLED POLYPROPYLENE
                </strong>
              </h1>
              <p>
                At {company}, we are committed to advancing sustainable
                packaging through innovative recycling technologies and
                responsible manufacturing practices. Under our REPLAST
                initiative, we manufacture high-quality polypropylene (PP)
                packaging solutions using recycled materials, helping reduce
                plastic waste and conserve valuable natural resources.
              </p>
              <p>
                With our expertise in recycling and advanced manufacturing, we
                offer products containing up to 100% recycled PP, while
                maintaining the strength, durability and performance required
                for demanding industrial applications.
              </p>
              <p className="mb-0">
                Our commitment to sustainability focuses on recycled material
                traceability, responsible resource management and supporting the
                transition towards a circular economy.
              </p>
            </div>
            <div className="col-lg-5 col-12 text-center">
              <img loading="lazy" decoding="async"
                src="/assets/images/recycled-pp-bag.webp"
                alt="Black 100% recycled polypropylene bulk bag, AENOR certified"
                className="w-100 rounded-4"
                width="750"
                height="750"
                style={{
                  maxWidth: "480px",
                  height: "auto",
                  background: "#fff",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sectionContainer pb-0">
        <div className="container pb-4">
          <PpwrSheet company={company} />
        </div>
      </section>

      <section className="sectionContainer">
        <div className="container">
          <div className="section-title-wrap without-tab mb-4">
            <h2 className="section-title mb-3">Recycling Process</h2>
          </div>
          <div className="row mb-4">
            <div className="col-12">
              <strong>
                "Embracing a sustainable future, RAS leads the way in recycling
                post-consumer materials, reminding us: 'Reuse your past, recycle
                your present to save your future.'"
              </strong>
            </div>
          </div>

          <div className="rsteps">
            {STEPS.map((step, i) => (
              <article
                key={step.title}
                className={`rstep ${i % 2 ? "rstep--rev" : ""}`}
              >
                <div
                  className={`rstep__media ${step.images.length > 1 ? "rstep__media--duo" : ""}`}
                >
                  <span className="rstep__no" aria-hidden="true">
                    {step.no}
                  </span>
                  {step.images.map((img) => (
                    <img
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      width={img.w}
                      height={img.h}
                      loading="lazy"
                    />
                  ))}
                </div>
                <div className="rstep__body">
                  <span className="rstep__eyebrow">Step {Number(step.no)}</span>
                  <h3 className="rstep__title">{step.title}</h3>
                  <p className="rstep__text">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
