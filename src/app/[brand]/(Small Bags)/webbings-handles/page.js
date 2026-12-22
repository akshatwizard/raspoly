import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/webbings-handles");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>WEBBINGS</h1>
            <p>
              <img loading="lazy" decoding="async"
                src="assets/images/banner/multi.jpeg"
                alt="PP Raffia loops"
                style={{ width: "550px", float: "right", borderRadius: "15px" }}
              />
              Loops are mainly made of PP Raffia material, but can also be made
              of PP multifilament. The standard widths of the loops are 40 mm
              and 50 mm.
            </p>
            <h4>PP Raffia loops</h4>
            <ol>
              <li>Standard variant</li>
              <li>Solid material so that the loop “stands”</li>
              <li>Favorable price</li>
              <li>Various colors (white, blue, black, red, green, …)</li>
              <li>PP Multifilament loops</li>
              <li>Soft material so that the loop “falls”</li>
              <li>The more expensive version of loops</li>
              <li>Less colors available</li>
            </ol>
            <h4>Web Tie</h4>
            <p>
              Made of multifilament yarns, polyester or polypropylene and used
              to tie the inlets and outlets. Also called a Bias Strap, Tape, or
              Spout Ties.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
