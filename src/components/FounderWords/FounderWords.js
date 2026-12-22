import React from "react";

export default function FounderWords() {
  return (
    <section className="sectionContainer">
      <div className="container founderBx">
        <div className="row">
          <div className="col-lg-4 text-center">
            <img loading="lazy" decoding="async" src="assets/images/banner/founder.png" alt="" />
          </div>

          <div className="col-lg-8 text-center">
            <h1>Our Leadership</h1>
            <p>
              "Celebrating the art of packaging: where creativity meets
              reliability, ensuring your products shine from shelf to doorstep."
            </p>
            <span className="founderSign">-Mr. R.K. Chaudhary <br/>Chairman, RAS Group</span>
          </div>
        </div>
      </div>
    </section>
  );
}
