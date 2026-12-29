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
    text: "Every recycled bag begins with what is already used. We source post-consumer and post-industrial polypropylene waste, such as used woven sacks, FIBC jumbo bags, packaging film and production off-cuts, through a network of authorised collectors, aggregators and industrial partners. Each incoming lot is inspected on arrival for material type, colour and contamination. It is then recorded, so its origin can be traced through the whole process. Keeping polypropylene out of landfills and open burning turns a waste problem into a dependable raw-material stream.",
    banner: true,
    images: [
      { src: "/assets/images/about/recycle-step-1-v3.webp", alt: "Post-consumer waste: used polypropylene bags collected for recycling", w: 991, h: 318 },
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
      { src: "/assets/images/about/recycle-step-3-v2.webp", alt: "Regranulation extruder line producing recycled polypropylene granules", w: 1000, h: 667 },
      { src: "/assets/images/about/recycle-step-3b.webp", alt: "Recycled polypropylene granules being poured from a scoop", w: 1000, h: 563 },
    ],
    stack: true,
  },
  {
    no: "04",
    title: "Extrusion & Bag Making",
    text: "The recycled granules, with additives such as UV stabilisers where needed, are extruded into flat tapes. The tapes are stretched for strength and woven into fabric on circular looms. The fabric is coated or laminated if required, then printed, cut and stitched into PP woven bags and FIBC jumbo bags to each customer's specification. Every finished bag is inspected for size, strength and stitching quality before dispatch. This closes the loop and gives used plastic a new, useful life.",
    images: [
      { src: "/assets/images/about/recycle-step-4a-v2.webp", alt: "Stitching a recycled polypropylene bag on an industrial sewing machine", w: 451, h: 677 },
      { src: "/assets/images/about/recycled-black-bag.webp", alt: "Black recycled polypropylene FIBC bag", w: 750, h: 750 },
    ],
  },
];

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
                  className={`rstep__media ${step.banner ? "rstep__media--banner" : step.stack ? "rstep__media--stack" : step.images.length > 1 ? "rstep__media--duo" : ""}`}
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
