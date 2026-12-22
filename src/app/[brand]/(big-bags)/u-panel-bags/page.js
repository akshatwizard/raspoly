import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/u-panel-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="row">
          <div className="section-title-wrap without-tab">
            <h1 className="section-title mb-3">U-Panel Bags</h1>
          </div>

          <div className="col-lg-8">
            <h5>U Panel FIBC Bags</h5>
            <p>
              U panel FIBC bags are a type of Flexible Intermediate Bulk
              Container (FIBC) that are designed with a U-shaped panel on either
              side of the bag. The U-panel design creates a more cubic shape
              when the bag is filled, allowing for better space utilization
              during transportation and storage.
              <br />
              <br />
              U-panel FIBC bags are typically made from woven polypropylene
              fabric, which provides strength and durability to handle the
              weight of the contents. These bags can be customized with various
              features, such as liners, coatings, and discharge options, to suit
              different application requirements.
              <br />
              <br />
              U-panel FIBC bags are commonly used for the transportation and
              storage of dry and granular materials, such as grains, seeds,
              powders, and aggregates. The U-panel design ensures that the bag
              maintains its shape during transport, reducing the risk of bulging
              or collapsing. This, in turn, helps to minimize the use of space
              during transportation and storage, leading to cost savings.
              <br />
              <br />
              Overall, U-panel FIBC bags are a cost-effective and versatile
              option for bulk material transportation and storage, especially
              for those looking to optimize space utilization.
            </p>
          </div>
          <div className="col-lg-4 d-flex align-items-center justify-content-center">
            <div className="image-content d-flex align-items-center justify-content-center">
              <img loading="lazy" decoding="async"
                src="/assets/images/FIBC/U-panel.jpeg"
                alt="U-Panel FIBC Bags"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
