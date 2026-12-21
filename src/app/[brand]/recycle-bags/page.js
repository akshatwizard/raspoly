import React from "react";
import { getBrand } from "@/config/getBrand";

const STEPS = [
  {
    title: "Step 1 - Responsible Sourcing",
    text: "Every recycled bag begins with what others throw away. We source post-consumer and post-industrial polypropylene waste, such as used woven sacks, FIBC jumbo bags, packaging film and production off-cuts, through a network of authorised collectors, aggregators and industrial partners. Each incoming lot is inspected on arrival for material type, colour and contamination. It is then recorded, so its origin can be traced through the whole process. Keeping polypropylene out of landfills and open burning turns a waste problem into a dependable raw-material stream.",
    images: [
      { src: "/assets/images/about/recycle-step-1.webp", alt: "Waste material receiving bays", w: 900, h: 822 },
    ],
  },
  {
    title: "Step 2 - Segregation & Cleaning",
    text: "Collected material is sorted by polymer grade, colour and condition. Anything that isn't PP, such as paper labels, other plastics, metal and dirt, is removed. The sorted PP is shredded into small flakes and washed in several stages to strip away dust, residues and leftover labels. The flakes are then dried to the right moisture level before moving on. Clean, dry, consistent input is what decides the strength and finish of the final bag.",
    images: [
      { src: "/assets/images/about/recycle-step-2.webp", alt: "Workers sorting collected bags", w: 900, h: 506 },
    ],
  },
  {
    title: "Step 3 - Regranulation",
    text: "The clean flakes are fed into an extruder and melted at a controlled temperature. The molten polymer passes through fine mesh filters that hold back any remaining impurities. It is then cut into uniform recycled PP granules. Each batch is checked for melt flow, colour and cleanliness before it is released. That way it runs predictably on our production lines.",
    images: [
      { src: "/assets/images/about/recycle-step-3.webp", alt: "Recycled polypropylene granules", w: 900, h: 506 },
    ],
  },
  {
    title: "Step 4 - Extrusion & Bag Making",
    text: "The recycled granules, with additives such as UV stabilisers where needed, are extruded into flat tapes. The tapes are stretched for strength and woven into fabric on circular looms. The fabric is coated or laminated if required, then printed, cut and stitched into PP woven bags and FIBC jumbo bags to each customer's specification. Every finished bag is inspected for size, strength and stitching quality before dispatch. This closes the loop and gives used plastic a new, useful life.",
    images: [
      { src: "/assets/images/about/recycle-step-4.webp", alt: "Pallet of finished recycled polypropylene bags", w: 900, h: 600 },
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
              <img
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
              <img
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
        <div className="container text-center pb-4">
          <img
            src="/assets/images/about/ppwr-regulation-bags.webp"
            alt="PPWR regulation compliant bags — recycled polypropylene bag specification sheet"
            className="rounded-4"
            width="531"
            height="680"
            loading="lazy"
            style={{ width: "100%", maxWidth: "460px", height: "auto", boxShadow: "0 4px 24px rgba(0,0,0,.1)" }}
          />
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

          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className={`row row-gap-3 align-items-center bg-light p-4 rounded-4 ${i ? "mt-4" : ""}`}
            >
              <div
                className={`col-lg-4 col-md-5 col-12 ${i % 2 ? "order-md-2" : ""}`}
              >
                {step.images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    className="w-100 rounded-3 mb-2"
                    width={img.w}
                    height={img.h}
                    loading="lazy"
                    style={{ height: "auto" }}
                  />
                ))}
              </div>
              <div className="col-lg-8 col-md-7 col-12">
                <h3 style={{ color: "#233382" }}>{step.title}</h3>
                <p className="mb-0">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
