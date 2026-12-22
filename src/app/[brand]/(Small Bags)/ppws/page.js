import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/ppws");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
          <div className="section-title-wrap without-tab">
            <h1 className="section-title mb-3">PP Woven Bags</h1>
          </div>
        <div className="row row-gap-5 bg-light p-4 rounded-4">
          <div className="col-lg-12">
            <div className="content-container">
              <div className="ppws-text-content">
                {/* <h1>PP Woven Sacks</h1> */}
                <p>
                  <img loading="lazy" decoding="async"
                    src="/assets/images/small/ppws.jpeg"
                    alt="PP Woven Bags and Sacks Manufacturer"
                  />
                  PP woven bags are PP plastic bags produced by the weaving
                  process. To create a fabric for the needs of the plastic
                  industry, several threads or tapes are weaved in two
                  directions (warp and weft). This process is known as weaving.
                  One type of thermoplastic resin material created by the
                  polymerization of propylene is polypropylene (PP).
                </p>
                <p>
                  <span style={{ fontWeight: "600" }}>
                    Agriculture packaging:
                  </span>{" "}
                  Polypropylene woven bags for agricultural use Agriculture
                  products including feed, fruits, vegetables, aquatic products,
                  etc. are frequently transported and stored in woven bags.
                </p>
                <p>
                  <ol type="I">
                    <li>
                      Food contact packaging - These bags are also increasingly
                      being used to package foods such as maize, rice, flour,
                      and others.
                    </li>
                    <li>
                      Geotechnical engineering - Woven PP fabrics are excellent
                      for use in buildings, ports, mines, railroads, irrigation
                      projects, roads, and other structures. Because of their
                      capacity to filter, drain, isolate, and prevent seepage,
                      they are favored geosynthetics.
                    </li>
                    <li>
                      PP woven bags, which are used as flood control items, are
                      essential in minimizing the negative impacts of floods.
                      For the building of river banks, dams, and other projects
                      of this nature, woven polypropylene sandbags are
                      frequently required.
                    </li>
                    <li>
                      Special applications - Woven PP bags can also be
                      customized for a variety of very specialized uses.
                      Examples include UV-resistant versions that last longer
                      even when exposed to sunshine all the time.
                    </li>
                  </ol>
                </p>
                <p>
                  Polypropylene is a 100% recyclable material that is both
                  reusable and recyclable. As a result, it has no impact on the
                  generation of waste. The makers of woven bags and other
                  sellers reuse these bags after several uses to create other
                  consumable goods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
