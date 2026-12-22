import React from "react";
import ReadMore from "@/components/ReadMore/ReadMore";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/fibc");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="row row-gap-3">
          <div className="col-lg-12">
            <div className="content-container">
              <div className="row row-gap-5">
                <div className="col-lg-7 col-md-8 col-12">
                  <div className="text-content">
                    <h1>What Are FIBC Bags ?</h1>
                    <p>
                      A flexible intermediate bulk container (FIBC), jumbo, bulk
                      bag, super sack, big bag, or tonne bag is an industrial
                      container made of flexible fabric that is designed for
                      storing and transporting. It has multiple industrial
                      applications
                      <br />
                      <br />
                      FIBCs are most often made of thick woven strands of
                      oriented polypropylene,[4] either coated or uncoated. FIBC
                      bags are used around the world as an economical
                      alternative to traditional shipping and storage solutions,
                      such as wood pallets, plastic containers or metal bins.
                      <br />
                      <br />
                      FIBC bags are used because of their practicality,
                      durability, reusability and other beneficial qualities
                      that make them ideal shipping, containing and storage
                      solutions. Depending on what they’re used for, FIBC bags
                      can be made of different materials or designed in
                      different shapes and sizes. FIBC bags are designed to
                      withstand enormous tensile strength, with some types being
                      rated to carry up to 5,000 pounds per bag.
                    </p>
                  </div>
                </div>
                <div className="col-lg-5 col-md-4 col-12 d-flex align-items-center">
                  <div className="image-content">
                    <img loading="lazy" decoding="async"
                      src="/assets/images/FIBC/01.jpg"
                      alt="What Are FIBC Bags Made Of ?"
                    />
                  </div>
                </div>
                <ReadMore className="col-12">
                  <h2>What Are FIBC Bags Made Of ?</h2>
                  <p>
                    Manufacturers can use a variety of materials to produce bulk
                    bags. However, the most common material used to produce FIBC
                    bags is polypropylene — a petroleum-based product.
                    Polypropylene is a soft, woven, flexible and lightweight
                    thermoplastic that’s entirely recyclable.
                    <br />
                    <br />
                    Polypropylene is an inert material, meaning it won’t undergo
                    erosion and degradation due to chemical processes. This
                    property is what gives FIBC bags the durability and
                    reusability that make them so desirable in shipping and
                    storage solutions. The tight weave of polypropylene fibers
                    makes FIBC bags and capable of holding weights exponentially
                    heavier than the material itself. These properties and more
                    are what make FIBC bags beneficial and increasingly popular
                    in the supply chain.
                  </p>

                  <h3>What are the benefits of FIBC ?</h3>
                  <ol type="1">
                    <li>Worker Safety</li>
                    <li>Product Safety</li>
                    <li>Cost Effectiveness</li>
                    <li>Recyclability</li>
                    <li>Maximized Storage</li>
                    <li>Labor Saving</li>
                    <li>Improved transport and Handling</li>
                    <li>Versatility</li>
                  </ol>

                  <h4>Areas where FIBC is most frequently used ?</h4>
                  <ol type="1">
                    <li>Agriculture</li>
                    <li>Chemical production</li>
                    <li>Construction</li>
                    <li>Engineering</li>
                    <li>Fishing</li>
                    <li>Manufacturing</li>
                    <li>Mining</li>
                    <li>Pharmaceuticals</li>
                  </ol>
                  <p>
                    <span style={{ fontWeight: "600" }}>Bulk bags</span>,
                    another commonly used name for{" "}
                    <span style={{ fontWeight: "600" }}>FIBC bags</span> are the
                    most popular form of bulk goods packaging in the market.
                    They are used for the transport and storage of all types of
                    loose or granulated materials.
                  </p>
                </ReadMore>
                <div className="col-12 mt-1">
                  <h4>
                    FIBC bags come with various Filling/Discharge/Loop options.
                    Every customer has different requirements and uses a
                    different style of bag.
                  </h4>

                  <div className="row row-gap-5">
                    <div className="col-lg-4 mt-4">
                      <h6>Filling Options</h6>
                      <ol type="1">
                        <li>Open top with them</li>
                        <li>Tie down Flap</li>
                        <li>Skirt Duffle top</li>
                        <li>Filling Spout</li>
                        <li>Open top with draw cord</li>
                        <li>Conical Spout</li>
                      </ol>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <h6>Discharge Options</h6>
                      <ol type="1">
                        <li>Full drop bottom</li>
                        <li>Discharge Spout</li>
                        <li>Discharge Spout with protective flap</li>
                        <li>Discharge Spout with Iris Closure</li>
                        <li>Discharge Spout with Petal Closure</li>
                      </ol>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <h6>Lifting Loop Options</h6>
                      <ol type="1">
                        <li>Cross corner loops</li>
                        <li>U Panel with side seam loops</li>
                        <li>Tunnel lift bags</li>
                        <li>Single Loop</li>
                        <li>Two Loops</li>
                        <li>Finger Loops</li>
                        <li>Single/ Double Stevedore Loops</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
