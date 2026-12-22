import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/history");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Company History</h1>
        </div>
        <div className="row row-gap-4">
          <div className="col-lg-8 col-md-7 col-12">
            <p>
              Our journey began in 1983 with a dream, and with every rising sun,
              we moved forward, giving wings to that dream and watching it soar.
              Starting with the trading of jute bags and later establishing a
              small manufacturing setup under a modest shed, we steadily
              progressed. In 1987, we inaugurated a larger facility in Varanasi
              for mass production of jute bags, marking a significant step in
              our growth.
            </p>
            <p>
            By 1999, we installed our first tapeline of 100 kg/hour along with 10 looms dedicated to the production of HDPE/PP bags. Recognizing the shifting demands of our customers, we gradually expanded our capacity, adding more tapelines and looms, which paved the way for us to become a prominent player in the segment
            </p>
            <p>In 2002, we diversified into the paper production industry by setting up a new plant in Varanasi. Building on this, in 2006, we expanded our operations by acquiring a paper plant in Pune, further strengthening our foothold in the paper industry.</p>
            <p>In 2011, we took a bold step into the global market with the export of FIBCs.</p>
            <p>From then with every new day, we continue to add value in all the segments we operate, setting new milestones along the way.</p>
          </div>
          <div className="col-lg-4 col-md-5 col-12">
            <img loading="lazy" decoding="async" src="/assets/images/logo/logo_ras_website.png" alt="Company History" />
          </div>
        </div>
      </div>
    </section>
  );
}
