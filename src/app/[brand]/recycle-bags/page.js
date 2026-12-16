import React from "react";
import { getBrand } from "@/config/getBrand";

export default function page({ params }) {
  const company = getBrand(params).companyName;

  return (
    <>
      <section className="sectionContainer pb-0">
        <div className="container">
          <div className="row align-items-center row-gap-4 bg-light p-4 p-lg-5 rounded-4">
            <div className="col-lg-7 col-12">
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

      <section className="sectionContainer">
        <div className="container">
          <div className="section-title-wrap without-tab mb-5">
            <h2 className="section-title mb-3">
              To start from where it ends……
            </h2>
          </div>
          <div className="row mb-3">
            <div className="col-12">
              <strong>
                "Embracing a sustainable future, RAS leads the way in recycling
                post-consumer materials, reminding us: 'Reuse your past, recycle
                your present to save your future.'"
              </strong>
            </div>
          </div>

          <div className="row row-gap-4 bg-light p-4 rounded-4">
            <div className="col-lg-2 col-md-5 col-12">
              <img
                src="/assets/images/about/separatingreplast.png"
                alt=""
                className="rounded-3"
              />
            </div>
            <div className="col-lg-8 col-md-7 col-12">
              <span
                style={{
                  fontWeight: "600",
                  marginBottom: "20px",
                  display: "block",
                }}
              >
                Step 1 - Separating
              </span>
              <p>
                We begin by feeding plastics-rich shredder residue into the
                process for size reduction. Next, we meticulously remove
                non-plastic materials such as metal, rubber, wood, glass, fluff,
                foam, textiles, and dirt.
              </p>
            </div>
          </div>

          <div className="row mt-5 row-gap-3 bg-light p-4 rounded-4">
            <div className="col-lg-8 col-md-6 col-12">
              <h3>Step 2 - Cleaning</h3>
              <p>
                In the washing and preparation stage, we eliminate non-target
                plastics. Our polyolefin purification process effectively cleans
                and sorts polypropylene (PP) and polyethylene (PE) polymers,
                while our styrenics purification targets and separates ABS and
                HIPS polymers.
              </p>
            </div>
            <div className="col-lg-2 col-md-6 col-12">
              <img
                src="/assets/images/about/Cleaningreplast.png"
                alt=""
                className="rounded"
              />
            </div>
          </div>

          <div className="row mt-5 row-gap-3 msterbatchRow  bg-light p-4 rounded-4">
            <div className="col-lg-2 col-md-6 col-12">
              <img
                src="/assets/images/about/finishingreplast.png"
                alt=""
                className="rounded"
              />
            </div>
            <div className="col-lg-7 col-md-6 col-12">
              <h3>Step 3 - Finishing</h3>
              <p>
                Once the waste is cleaned, we proceed to formulate, blend, and
                compound the granulates. Following thorough quality checks,
                certification, and packaging, our customers receive a clean and
                sustainable product.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
