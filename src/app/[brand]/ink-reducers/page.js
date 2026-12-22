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
          <h1 className="section-title mb-3">Colours and Pigments</h1>
        </div>
        <div className="row bg-light p-4 rounded-4">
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
      </div>
    </section>
  );
}
