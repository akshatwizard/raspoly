import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/ink-reducers");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Ink &amp; Masterbatches</h1>
        </div>
        <div className="row bg-light p-4 rounded-4" id="ink">
          <div className="col-12">
            <h4>Woven Sack Inks</h4>
            <p>
              <img loading="lazy" decoding="async"
                src="/assets/images/small/color&pigment.jpeg"
                alt="Woven Sack Inks, Colours and Pigments"
                style={{
                  width: "450px",
                  float: "right",
                  borderRadius: "15px",
                  margin: "0 0 10px 20px ",
                }}
              />
              Our woven sack inks are primarily low-viscosity and alcohol-based,
              designed for both treated and untreated woven sack fabrication.
              These inks can be printed using flexographic printing technology
              and are formulated with various resistant properties, including
              urea resistance, alkali resistance, and rub resistance. Woven
              sacks are primarily used for outer packaging of products.
            </p>
            <h4>HDPE Woven Sack Fabrics Printing Inks</h4>
            <p>
              Our HDPE woven sack printing inks are of superior quality, meeting
              our customers' highest standards. They are ideal for high-speed
              printing and fine line applications on polyethylene film. Our
              gravure inks boast excellent adhesion, gloss, depth, print finish,
              and high print density.
            </p>
            <h4>Features:</h4>
            <ol>
              <li>Sharp Print ability</li>
              <li>High Strength</li>
              <li>Good scratch Resistance</li>
              <li>Compliance with global standards and specifications.</li>
              <li>
                Suitable for printing on both untreated and treated HDPE/PP
                woven sacks.
              </li>
              <li>Resistance to alkali and urea.</li>
              <li>
                Ultra-gloss inks available for domestic and international
                markets
              </li>
            </ol>
            <p>
              Our highly efficient inks can be used on both polyester and BOPP
              films, featuring high print density, excellent print finish, and
              adhesion properties. They find versatile applications on various
              substrates, including pan, oil and vanaspati, soap wrappers, and
              more.
            </p>
            <h4>Substrates:</h4>
            <p>
              These inks can be printed on all types of polyethylene, requiring
              a treatment level of 38 dynes/cm for optimal adhesion and
              resistance properties.
            </p>
            <h4>Ink Preparation:</h4>
            <p>
              Mix 5% of catalyst (Hardener A) and 5% of catalyst (Hardener B)
              with AR ink at the time of printing, stirring well. A lower
              proportion of catalyst may lead to inferior resistance properties
            </p>
            <h4>Press Returns:</h4>
            <p>
              Press returns should be mixed with fresh inks in a ratio of 1:4,
              ensuring that the amount of catalyst corresponds to the quantity
              of fresh ink.
            </p>
            <h4>Diluents:</h4>
            <p>
              Our inks tolerate a wide range of solvents to accommodate
              variations in press speed and conditions. Recommended diluents
              include toluene or a blend of isopropyl alcohol, with butyl
              alcohol suggested as a retarder.
            </p>
            <h4> Resistance Testing:</h4>
            <>
              <img loading="lazy" decoding="async"
                src="https://www.raspoly.com/wp-content/uploads/2018/11/color&pigment2.jpeg"
                alt="Woven Sack Inks, Colours and Pigments"
                style={{ width: "450px", float: "right", borderRadius: "15px" }}
              />
              <p>
                After a minimum of 48 hours of curing, prints should be immersed
                in a 2% aqueous sodium hydroxide solution for 24 hours.
                Following this, the prints should be rinsed under tap water and
                gently rubbed with cotton soaked in water; the prints must not
                come off. Our two-pack ultra-gloss AR inks are ideal for
                detergent, washing powder, oil/ghee, spice packaging, and all
                food packaging containing oils and spices. Inferior resistance
                properties may result from:
              </p>
              <strong>
                A treatment level lower than the recommended 38 dynes/cm
              </strong>
              <br />
              <br />
              <strong>Improper catalyst ratio or mixing</strong>
            </>
            <h4 className="mt-3">Colour Range:</h4>
            <p>
              We offer a full range of Pantone basic shades, including metallic
              and ARSR shades, as well as lightfast shades.
            </p>
          </div>
        </div>
        <div className="row mt-5" id="masterbatch">
          <div className="col-12">
            <div className="row mb-5 bg-light p-4 rounded-4">
              <div className="col-lg-12">
                <h2 className="h1">Masterbatch</h2>
                <p>
                  <img loading="lazy" decoding="async"
                    src="/assets/images/banner/masterbatch.webp"
                    alt="Color and Additive Masterbatches"
                    style={{
                      float: "right",
                      width: "335px",
                      maxWidth: "100%",
                      height: "200px",
                      objectFit: "cover",
                      objectPosition: "center",
                      borderRadius: "5px",
                      margin: "0 0 10px 20px",
                    }}
                  />
                  Colour masterbatch is a concentrated blend of pigments and
                  polymer carriers used to achieve vibrant, uniform and
                  consistent colours in plastic products. Available in a wide
                  range of shades, it helps enhance the visual appeal and colour
                  consistency of plastic materials. Suitable colour masterbatch
                  selection ensures smooth colour dispersion and reliable
                  results across various plastic manufacturing applications.
                </p>
              </div>
            </div>

            <div className="row msterbatchRow">
              <div className="col-lg-4 col-md-6 col-12 mb-5 d-flex align-items-center justify-content-center">
                <img loading="lazy" decoding="async" src="/assets/images/small/color.jpeg" className="w-100" />
              </div>
              <div className="col-lg-8 col-md-6 col-12">
                <h3>Color Masterbatch</h3>
                <p>
                  A color masterbatch, also known as a color concentrate, is a
                  granule designed for coloring thermoplastics. It comprises one
                  or more colorants combined with a polymer-specific carrier
                  resin. The formulation of a color masterbatch is referred to
                  as its recipe.
                </p>
              </div>
            </div>

            <div className="row bg-light p-4 rounded-4  mb-5">
              <div className="col-lg-8 col-md-6 col-12 ">
                <h3>UV Masterbatch</h3>
                <p>
                  UV masterbatches safeguard polymers from UV degradation,
                  prevent discoloration, and enhance processability. UV
                  stabilizer masterbatches do not absorb harmful UV radiation,
                  ensuring excellent performance while stabilizing mechanical
                  properties and elongation.
                </p>
              </div>
              <div className="col-lg-4 col-md-6 col-12 d-flex align-items-center justify-content-center">
                <img loading="lazy" decoding="async"
                  src="/assets/images/small/uv.jpeg"
                  alt="Color and Additive Masterbatches"
                  className="w-100"
                />
              </div>
            </div>

            <div className="row msterbatchRow ">
              <div className="col-lg-4 col-md-6 col-12 mb-5 d-flex align-items-center justify-content-center">
                <img loading="lazy" decoding="async"
                  src="/assets/images/small/calcium.jpeg"
                  className="w-100"
                />
              </div>
              <div className="col-lg-8 col-md-6 col-12">
                <h3>Calcium Masterbatch</h3>
                <p>
                  Calcium carbonate masterbatch, also known as filler
                  masterbatch, is a compound made from calcium carbonate,
                  primary polyethylene resin, and various dispersing plastic
                  additives. This product serves as a filler to help reduce
                  costs, enhance productivity, and shape the final product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
