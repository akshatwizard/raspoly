import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/food-grade-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Food-Grade Bags</h1>
        </div>
        <div className="row bg-light p-4 rounded-4 row-gap-4">
          <div className="col-lg-8 col-md-7 col-12">
            <p>
              <strong>Food-grade bags</strong> are specifically designed to store and transport food items safely. They are made from materials that are safe for direct contact with food and do not contain harmful chemicals or toxins that could leach into the food. These bags meet strict health and safety standards set by regulatory bodies, ensuring that they are manufactured under hygienic conditions to avoid contamination.
            </p>
            <p>
              <strong>Common uses</strong> for food-grade bags include storing and transporting grains, produce, meat, baked goods, and other food products. These bags are often used in food processing, packaging, and retail industries. Depending on the specific needs of the food being stored or transported, they come in various types and materials, including plastic, paper, and biodegradable options.
            </p>
            <ul>
              <li><strong>Grains</strong>: Used for safely storing and transporting rice, wheat, corn, and other bulk grains.</li>
              <li><strong>Produce</strong>: Ideal for fruits and vegetables that need to be kept fresh and free from contamination.</li>
              <li><strong>Meat</strong>: For packing and storing meat products in hygienic, food-safe conditions.</li>
              <li><strong>Baked Goods</strong>: Ensures that bread, cakes, and pastries remain fresh and uncontaminated.</li>
            </ul>
            <p>
              Food-grade bags play a crucial role in maintaining the quality, safety, and freshness of food products throughout the supply chain.
            </p>
          </div>
          <div className="col-lg-4 col-md-5 col-12">
          <img loading="lazy" decoding="async" src="/assets/images/FIBC/food-grade.avif" alt="Food-Grade Bags" className="rounded-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
