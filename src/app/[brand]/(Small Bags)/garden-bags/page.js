import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/garden-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">garden bag</h1>
        </div>
        <div className="row bg-light p-4 rounded-4 row-gap-4">
          <div className="col-lg-8 col-md-7 col-12">
            <p>
              A <strong>garden bag</strong> is a specialized bag designed for gardening tasks, offering convenience and organization for tools, plants, and other gardening supplies. Here are some key features and uses of garden bags:
            </p>
            <h4>Materials:</h4>
            <ol>
              <li>
                <strong>Durable Fabrics</strong>: Garden bags are typically made from heavy-duty materials like canvas, nylon, or polypropylene, ensuring they can withstand outdoor conditions and rough handling.
              </li>
              <li>
                <strong>Weather-Resistant</strong>: Many garden bags are designed to be weather-resistant or water-repellent, protecting contents from moisture and dirt.
              </li>
            </ol>
            <h4>Design Features:</h4>
            <ol>
              <li>
                <strong>Multiple Pockets</strong>: Garden bags often feature multiple pockets and compartments to keep tools, seeds, gloves, and other supplies organized and easily accessible.
              </li>
              <li>
                <strong>Large Capacity</strong>: They come in various sizes, from small tote bags to larger containers, allowing gardeners to carry everything they need for a day in the garden
              </li>
              <li>
                <strong>Handles and Straps</strong>: Most garden bags have sturdy handles and sometimes adjustable shoulder straps for easy carrying, making it easier to transport items around the yard.
              </li>
            </ol>

            <h4>Types of Garden Bags:</h4>
            <ol>
              <li>
                <strong>Tool Bags</strong>: Designed specifically for carrying gardening tools like pruners, trowels, and gloves, these bags often feature pockets tailored to hold specific tools securely.
              </li>
              <li>
                <strong>Harvesting Bags</strong>: These are used to collect fruits, vegetables, or flowers while gardening. They may have an open design or be structured to prevent crushing delicate produce.
              </li>
              <li>
                <strong>Kneeling Bags</strong>: Some garden bags double as kneeling pads, providing comfort while working on the ground. They often have storage pockets for tools and supplies.
              </li>
              <li>
                <strong>Waste Bags</strong>: These are designed for collecting garden waste, such as leaves, branches, and clippings, making cleanup easier.
              </li>
            </ol>

            <h4>Uses:</h4>
            <ol>
              <li>
                <strong>Organization</strong>: Garden bags help keep gardening tools and supplies organized, reducing the time spent searching for items.
              </li>
              <li>
                <strong>Convenience</strong>: They allow gardeners to easily carry everything they need from one location to another, enhancing efficiency during gardening tasks.
              </li>
              <li>
                <strong>Mobility</strong>: Whether working in a small backyard or a large garden, garden bags enable mobility and quick access to tools, making gardening more enjoyable.
              </li>
            </ol>
            <p>Overall, garden bags are practical and essential accessories for both amateur and professional gardeners, helping to streamline gardening activities and keep supplies organized.</p>
          </div>
          <div className="col-lg-4 col-md-5 col-12">
            <img loading="lazy" decoding="async"
              src="/assets/images/small/garden-bag-new.webp"
              alt="Green woven polypropylene garden bag"
              className="rounded-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
