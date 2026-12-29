import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/shopping-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">shopping bag</h1>
        </div>
        <div className="row bg-light p-4 rounded-4 row-gap-4">
          <div className="col-lg-8 col-md-7 col-12">
            <p>
              A <strong>shopping bag</strong> is a large bag designed to carry
              items purchased in stores or markets, providing convenience and
              ease of transport for shoppers. These bags typically feature
              handles, which can be either short or long, allowing for
              comfortable carrying by hand or over the shoulder.
            </p>
            <h4>Materials:</h4>
            <ol>
              <li>
                <strong>Paper</strong>: Often made from recycled materials,
                paper bags are biodegradable and come in various strengths and
                styles. They may have a kraft paper finish for a rustic look or
                be coated for additional durability and moisture resistance
              </li>
              <li>
                <strong>Plastic</strong>: These bags are lightweight and
                water-resistant, making them a popular choice for grocery
                shopping. They can be either single-use (thin, grocery-style
                bags) or reusable (thicker, sturdier bags). Reusable plastic
                bags often have reinforced handles for added strength.
              </li>
              <li>
                <strong>Cloth</strong>: Made from materials like cotton, canvas,
                or non-woven polypropylene, cloth bags are durable and reusable.
                They come in various designs and colors, and many people prefer
                them for their sustainability, as they reduce the need for
                single-use plastic bags.
              </li>
            </ol>
            <h4>Design Features:</h4>
            <ol>
              <li>
                <strong>Handles</strong>: The handles can be made from the same
                material as the bag or from different materials like rope or
                fabric for added comfort and strength. Some bags may have padded
                handles for extra comfort during extended use.
              </li>
              <li>
                <strong>Size and Capacity</strong>: Shopping bags come in
                various sizes to accommodate different shopping needs, from
                small bags for a few items to large tote bags that can carry
                several groceries or larger purchases.
              </li>
              <li>
                <strong>Closure Options</strong>: Some bags feature closures
                like zippers or Velcro, while others remain open for easy access
                to items.
              </li>
            </ol>

            <h4>Benefits:</h4>
            <ol>
              <li>
                <strong>Reusability</strong>: Many shopping bags, especially those made from cloth or durable plastic, are designed for repeated use, helping to reduce waste and promote environmental sustainability.
              </li>
              <li>
                <strong>Customizability</strong>: Shopping bags can be customized with logos, designs, or slogans, making them effective promotional tools for businesses.
              </li>
              <li>
                <strong>Versatility</strong>: Beyond shopping, these bags can be used for a variety of purposes, such as carrying gym clothes, picnics, or beach gear.
              </li>
            </ol>
            <h4>Environmental Impact:</h4>
            <p>The rise of eco-consciousness has led to a shift towards reusable shopping bags. Many stores encourage customers to bring their own bags by offering discounts or incentives, promoting sustainable practices and reducing the reliance on single-use bags that contribute to environmental pollution.</p>
            <p>Overall, shopping bags play a crucial role in the retail experience, combining practicality with style and sustainability.</p>
          </div>
          <div className="col-lg-4 col-md-5 col-12">
            <img loading="lazy" decoding="async"
              src="/assets/images/small/shopping-v2a.webp"
              alt="Printed laminated PP woven shopping bag"
              width={337}
              height={224}
              className="rounded-2 w-100 mb-3"
            />
            <img loading="lazy" decoding="async"
              src="/assets/images/small/shopping-v2b.webp"
              alt="Colourful reusable PP woven shopping bag"
              width={328}
              height={218}
              className="rounded-2 w-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
