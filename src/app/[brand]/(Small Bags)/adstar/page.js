import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/adstar");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab">
          <h1 className="section-title mb-3">Block Bottom Bags</h1>
        </div>
        <div className="row">
          <div className="col-12 col-lg-8 col-md-5 d-flex justify-content-center align-items-center">
            <p>
              These square-bottom bags offer an ideal base for upright displays,
              combining the advantages of traditional side-gusseted bags with
              the stability of stand-up pouches. They sit compactly on shelves,
              resist tipping, and square up like a box. Commonly used for
              cement, resin, and other bulk packaging, these bags provide a
              reliable and efficient packaging solution.
            </p>
          </div>
          <div className="col-lg-4 col-md-7  col-12 mt-5">
            <img loading="lazy" decoding="async" src="/assets/images/small/Block-Bottom-bags-1.jpg" alt="Block Bottom Bags" />
          </div>
        </div>
      </div>
    </section>
  );
}
