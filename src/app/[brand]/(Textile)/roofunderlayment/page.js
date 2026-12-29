import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/roofunderlayment");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-4">
          <h1 className="section-title mb-3">Roof Underlayment</h1>
        </div>
        <div className="row">
          <div className="col-12">
            <img loading="lazy" decoding="async"
              src="/assets/images/small/roof-underlayment.webp"
              alt="Roll of synthetic roof underlayment"
              width={213}
              height={191}
              className="rounded-2"
              style={{ float: "right", margin: "0 0 12px 24px", width: "min(260px, 45%)", height: "auto" }}
            />
            <p>
              Roofing Underlayment serves as a critical barrier, protecting
              against water, wind, and severe weather while enhancing your
              roof's integrity. It is typically installed on the roof deck.
              <br />
              <br />
              Synthetic Underlayment, also known as non-bitumen synthetic
              underlayment, provides superior protection compared to traditional
              shingles. It is lightweight, easy to install, and designed to
              prevent skidding, enhancing walkability during installation. This
              tough material resists moisture, UV damage, tears, leaks, and
              fungal growth, and remains wrinkle-free even in harsh conditions.
              Available in longer, wider rolls, it reduces the number of trips
              up the ladder
            </p>

            <div className="row">
              <div className="col-lg-4">
                <h4>Features</h4>
                <ol>
                  <li>Prevents water infiltration
                  </li>
                  <li>Extended UV exposure protection.</li>
                  <li>Good moisture and vapor resistance.</li>
                  <li>Tear and puncture resistant.</li>
                  <li>Slip-resistant surface.</li>
                  <li>Tough and durable materiale.</li>
                  <li>High-temperature tolerance.</li>
                  <li>Water and fire-resistant.</li>
                  <li>Wrinkle-free in all conditions.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
