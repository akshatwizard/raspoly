import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/multifilament-yarn");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Multifilament Yarn's</h1>
        </div>
        <div
          className="position-relative overflow-hidden mb-5"
          style={{
            borderRadius: "15px",
            height: "clamp(240px, 38vw, 452px)",
          }}
        >
          <img loading="lazy" decoding="async"
            src="/assets/images/yarn/mf-yarn-banner.webp"
            alt="Blue polypropylene multifilament yarn bobbins on a winding machine"
            width="1600"
            height="1066"
            fetchPriority="high"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 60%",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(20,30,80,.85) 0%, rgba(20,30,80,.55) 45%, rgba(20,30,80,0) 80%)",
            }}
          />
          <div
            className="position-absolute d-flex flex-column justify-content-center"
            style={{
              inset: 0,
              padding: "clamp(16px, 4vw, 48px)",
              maxWidth: "620px",
              color: "#fff",
            }}
          >
            <div
              style={{
                fontSize: "clamp(20px, 3vw, 34px)",
                fontWeight: 600,
                lineHeight: 1.2,
                marginBottom: "14px",
              }}
            >
              Polypropylene Multifilament Yarns
            </div>
            <div className="d-flex flex-wrap" style={{ gap: "8px" }}>
              {[
                "High & medium tenacity",
                "Intermingled · Twisted · Cabled",
                "300 – 5000 denier",
              ].map((t) => (
                <span
                  key={t}
                  style={{
                    background: "rgba(255,255,255,.18)",
                    border: "1px solid rgba(255,255,255,.45)",
                    borderRadius: "30px",
                    padding: "4px 12px",
                    fontSize: "clamp(11px, 1.3vw, 14px)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <h5>Polypropylene Multifilament Yarns</h5>
            <p>
              <img loading="lazy" decoding="async"
                src="assets/images/banner/thread.jpeg"
                alt="Uses & Functions"
                style={{
                  width: "400px",
                  maxWidth: "100%",
                  float: "right",
                  borderRadius: "15px",
                }}
                className="mb-3"
              />
              Our polypropylene multifilament yarns, available in high and
              medium tenacity, come in three types: intermingled, twisted, and
              cabled, with a denier range from 300 to 5000.
            </p>
            <h5>Uses & Functions</h5>
            <p>
              PP yarns serve as the ideal starting material for weaving,
              braiding, twisting, and sewing.
            </p>
            <h5>Features & Benefits</h5>
            <p>
              Our PP yarns are available in various colors, including natural,
              black, and blue, with additional colors upon request. They boast
              excellent technical properties, including high tenacity, chemical
              resistance, and flexibility. Precision winding is offered for
              coarse yarns, while high-quality twisting ensures smooth
              performance during sewing.
            </p>
            <h5>Applications</h5>
            <p>
              Common applications include sewing, slings, industrial use,
              braided ropes, webbing, nets, belts, and filtration.
            </p>
            <h5>Seam Variants</h5>
            <p>
              Available seam options include single chain, Heracles (overlock),
              double chain stitch, and Heracles (overlock) + chain stitch
              (safety stitch). The specific seam type is determined during
              production based on the capacity of the big bag.
            </p>
            <br />
            <br />

            <h4>AIM YARN</h4>
            <p>
              <img loading="lazy" decoding="async" className="aimsImg" src="assets/images/product/aim.jpeg" />
              Air Intermingled Yarns are produced through a process where air
              pressure creates nips at regular intervals, causing the flat yarn
              filaments to become entangled. This results in the yarns being
              intermingled along their length with evenly spaced nips. These
              yarns are ideal for use in high-speed fabric conversion machines,
              including those for narrow and wide fabrics, belts, and cords. The
              yarns are precision-wound with a stepped approach, ensuring smooth
              operation in high-speed processes such as stitching, weaving, and
              braiding.
            </p>
            <br />
            <br />
            <div className="row">
              <div className="col-lg-2"></div>
              <div className="col-lg-10" style={{ paddingLeft: "4.2rem" }}>
                <h4>TWISTED YARN </h4>
              </div>
            </div>
            <p>
              <img loading="lazy" decoding="async"
                className="aimsImg"
                src="assets/images/product/twisted.jpeg"
                style={{ float: "left" }}
              />
              Twisted yarns are produced by twisting flat yarns according to
              specific application requirements. These yarns are commonly used
              in fabrics, webbings, sack stitching, FIBCs (Flexible Intermediate
              Bulk Containers), flexible luggage, tarpaulins, and other similar
              products.
            </p>
            <br />
            <br />
            <br />
            <h4>FLAT YARN</h4>
            <p>
              <img loading="lazy" decoding="async" className="aimsImg" src="assets/images/product/flat.jpeg" />
              Flat yarns are simple, fully drawn yarns without any additional
              processing. They are commonly used in applications such as weft
              yarns in narrow webbings, various types of ropes, specialized
              woven fabrics, and webbings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
