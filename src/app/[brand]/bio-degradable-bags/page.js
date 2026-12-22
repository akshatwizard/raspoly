import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/bio-degradable-bags");
}


export default function page() {
  return (
    <>
      <section className="sectionContainer">
        <div className="container">
          <div className="section-title-wrap without-tab mb-5">
            <h1 className="section-title mb-3">Bio-Degradable Bags</h1>
          </div>
          <div className="row mb-3">
            <div className="col-12">
              <strong>
                RAS Polytex: Leading the Way in Bio-Degradable PP Bags
              </strong>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 col-md-12 col-12">
              <p>
                <img loading="lazy" decoding="async"
                  src="assets/images/bio.avif"
                  alt="Biodegradable PP Bags"
                  style={{
                    width: "400px",
                    float: "right",
                    borderRadius: "15px",
                  }}
                  className="mb-3"
                />
                RAS Polytex proudly unveils its revolutionary range of
                eco-friendly biodegradable polypropylene (PP) bags, designed to
                cater to the growing demand for sustainable and environmentally
                conscious packaging solutions. Expertly engineered using
                state-of-the-art technology, these innovative bags retain all
                the superior qualities of traditional PP bags—such as
                exceptional strength, durability, and versatility—while offering
                the remarkable advantage of natural decomposition in the
                environment.
              </p>
              <p>
                Our biodegradable PP bags are an ideal choice for diverse
                applications, including industrial packaging, retail, and
                storage. They deliver unmatched performance, offering resistance
                to wear, moisture, and chemicals, without compromising on their
                eco-friendly credentials. These bags effectively combine
                functionality and sustainability, empowering businesses to
                reduce their ecological footprint without sacrificing quality or
                reliability.
              </p>
              <p>
                Choosing RAS Polytex is more than just a business decision—it is
                a commitment to championing sustainability and actively
                contributing to the global fight against plastic waste. Designed
                to comply with stringent international environmental standards,
                our biodegradable PP bags are perfect for organizations seeking
                to align with green initiatives and demonstrate their dedication
                to preserving the planet.
              </p>
              <p>
                Partner with RAS Polytex to embrace a future of sustainable
                innovation. Together, we can redefine the packaging landscape
                and lead the movement toward a cleaner, greener, and more
                sustainable world.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
