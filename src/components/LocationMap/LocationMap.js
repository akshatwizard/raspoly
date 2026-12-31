import React from "react";

export default function LocationMap() {
  return (
    <section className="sectionContainer mt-5">
      <div className="container locationContainer">
        <div className="row">
          <div className="section-title-wrap without-tab">
            <h2 className="section-title mb-3">Raspoly Worldwide</h2>
            <p className="section-desc">
              Manufacturing in India - Supplying to the World
            </p>
          </div>
          <div className="col-lg-12">
            <img loading="lazy" decoding="async" src="/assets/images/map-v2.webp" alt="Map of RAS Polytex office and manufacturing locations in India" />
          </div>
        </div>
      </div>
    </section>
  );
}
