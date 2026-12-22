import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/bopp");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab">
          <h1 className="section-title mb-3">BOPP Printed Bags</h1>
        </div>
        <div className="row bg-light p-4 rounded-4">
          <div className="col-lg-12">
            <h3>BOPP Printed Bags</h3>
            <p>
              <img loading="lazy" decoding="async"
                src="/assets/images/small/bopp.jpeg"
                alt="BOPP Printed Laminated Bags"
                style={{ width: "400px", float: "right" }}
              />
              BOPP laminated bags are a popular, cost-effective, and
              eco-friendly packaging solution. Made by laminating pre-consumer
              plastic film onto fiberboard or cardboard, they are lightweight,
              durable, and ideal for packaging food, pharmaceuticals,
              electronics, and more
            </p>
            <h4>Benefits</h4>
            <ol>
              <li>
                <span style={{ fontWeight: "600" }}>Affordability:</span> BOPP
                bags are economical to produce, making them appealing for
                businesses seeking high-quality, low-cost packaging.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>Eco-Friendly:</span> These
                recyclable bags help reduce waste and pollution, supporting
                sustainable practices.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>
                  Strength & Durability:
                </span>{" "}
                The lamination process ensures strong, durable bags suitable for
                bulk shipments.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>Food Packaging:</span> BOPP
                bags protect food from contaminants, maintaining freshness
                during shipping and storage.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>Reusable:</span> They can be
                easily cleaned and reused, perfect for storing cooking
                ingredients or perishables.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>Visibility:</span> Their
                translucent nature enhances product presentation, ideal for
                showcasing items like produce or meat.
              </li>
            </ol>

            <h4>Key Features of BOPP Bags:</h4>
            <ol>
              <li>
                <span style={{ fontWeight: "600" }}>Solid & Uniform:</span>{" "}
                Provides structural integrity to protect contents
              </li>

              <li>
                <span style={{ fontWeight: "600" }}>
                  High Tensile Strength:
                </span>{" "}
                Strong and capable of handling heavy loads.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>
                  Clarity & Glossy Texture:{" "}
                </span>{" "}
                BExcellent visibility and a glossy finish for appealing
                presentation.
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>
                  {" "}
                  Waterproof & Low Electrostatic Charge:
                </span>{" "}
                Protects against moisture and static
              </li>
              <li>
                <span style={{ fontWeight: "600" }}>
                  Reverse Printing & High-Speed Printing:
                </span>{" "}
                Supports versatile branding with efficient printing processes.
              </li>
            </ol>
            <h5>Applications: </h5>
            <p>
              BOPP bags are widely used for packaging rice, wheat, spices,
              flour, fertilizers, seeds, sugar, grains, salt, chemicals, tea,
              coffee, shopping bags, and food products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
