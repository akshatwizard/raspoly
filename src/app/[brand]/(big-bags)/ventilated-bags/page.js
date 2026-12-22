import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/ventilated-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Ventilated FIBC Bags</h1>
        </div>
        <div className="row bg-light p-4 rounded-4 row-gap-4">
          <div className="col-lg-8 col-md-7 col-12">
            <p>
              A <strong>Ventilated FIBC (Flexible Intermediate Bulk Container) Bag</strong> is a type of bulk bag designed with air vents integrated into the woven fabric. These air vents, which are essentially mesh panels, allow for effective air circulation inside the bag. This helps prevent moisture buildup and keeps the contents dry and well-ventilated. The primary purpose of these bags is to maintain product freshness, reduce condensation, and prevent mold or spoilage, especially for items that require airflow for preservation.
            </p>
            <p>The <strong>key features</strong> of Ventilated FIBC bags include:</p>
            <ul>
              <li><strong>Airflow</strong>: Mesh fabric allows air to circulate freely, reducing moisture retention.</li>
              <li><strong>Moisture Prevention</strong>: Prevents dampness, spoilage, and mold growth by keeping contents dry.</li>
              <li><strong>Durable Construction</strong>: Made of strong woven polypropylene fabric for strength and longevity.</li>
              <li><strong>Customization</strong>: Can be tailored in size, shape, and venting pattern to meet specific requirements.</li>
            </ul>
            <p>The <strong>industries</strong> that use Ventilated FIBC bags include:</p>
            <ol>
              <li><strong>Agriculture</strong>: Primarily used for storing and transporting fresh produce like potatoes, onions, garlic, and fruits, which require good ventilation to remain fresh.</li>
              <li><strong>Wood</strong>: Ideal for wood pellets, firewood, or logs, which need to stay dry and well-ventilated to prevent moisture damage.</li>
              <li><strong>Seeds and Grains</strong>: Helps maintain the quality of grains and seeds by allowing airflow, preventing mold and spoilage.</li>
              <li><strong>Horticulture</strong>: Used for transporting plants, soil, and organic materials that benefit from air circulation.</li>
            </ol>
            <p>
              Ventilated FIBC bags offer an effective solution for industries that need to protect products from moisture while still ensuring proper airflow.
            </p>
          </div>
          <div className="col-lg-4 col-md-5 col-12">
          <img loading="lazy" decoding="async" src="/assets/images/FIBC/images.jfif" alt="Ventilated FIBC Bags" className="rounded-2 w-100" />
          </div>
        </div>
      </div>
    </section>
  );
}
