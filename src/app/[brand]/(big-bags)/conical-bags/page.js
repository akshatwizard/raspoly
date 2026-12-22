import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/conical-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Conical bags</h1>
        </div>
        <div className="row bg-light p-4 rounded-4 row-gap-4">
          <div className="col-lg-8 col-md-7 col-12">
            <p>
              A <strong>conical bag</strong> is a specialized bulk bag designed
              for the efficient discharge of materials that tend to be sticky or
              difficult to release, such as brown sugar, premixed flour, or
              other powdery substances. The conical shape at the bottom of the
              bag helps in preventing material buildup and ensures smooth,
              quick, and complete discharge of the contents. This design
              minimizes product residue inside the bag, making it ideal for
              industries handling materials prone to clumping or sticking
              together
            </p>
            <p>
              Conical bags are highly versatile and are used across a range of
              industries due to their effective design for discharging sticky or
              flow-resistant materials. The <strong>primary industries</strong>{" "}
              that commonly use conical bags include:
            </p>
            <ol>
              <li>
                <strong>Pharmaceuticals</strong>: For handling powders, fine
                chemicals, and other sensitive ingredients.
              </li>
              <li>
                <strong>Food Grains and Agricultural Products</strong>: For
                storing and discharging grains, seeds, brown sugar, premixed
                flour, etc.
              </li>
              <li>
                <strong>Animal Feed</strong>: For managing bulk feed that may
                have sticky or fine properties.
              </li>
              <li>
                <strong>Minerals and Powdered Metals</strong>: For easy
                discharge of finely powdered minerals, metals, and other dense
                materials.
              </li>
              <li>
                <strong>Tobacco</strong>: For packaging and handling tobacco
                products.
              </li>
              <li>
                <strong>Waste and Reprocessing</strong>: In the recycling and
                waste industries, conical bags are used for efficient handling
                of sticky or hard-to-discharge materials.
              </li>
              <li>
                <strong>Construction Materials</strong>: Ideal for cement, sand,
                and similar construction materials that can be challenging to
                discharge smoothly.
              </li>
              <li>
                <strong>Chemicals</strong>: For storing and discharging various
                chemical powders or slurries.
              </li>
              <li>
                <strong>Petroleum Products</strong>: Used for by-products or
                materials in oil and gas industries.
              </li>
              <li>
                <strong>Paper and Wood</strong>: For storing powdered wood
                products or pulp used in paper manufacturing.
              </li>
            </ol>
            <p>The conical bag's ability to ensure quick and easy discharge makes it an economical and customizable solution for these industries</p>
          </div>
          <div className="col-lg-4 col-md-5 col-12">
            <img loading="lazy" decoding="async" src="/assets/images/FIBC/conical-bag.png" alt="Conical FIBC Bags" />
          </div>
        </div>
      </div>
    </section>
  );
}
