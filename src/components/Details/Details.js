import React from "react";
import Link from "next/link";

export default function Details() {
  return (
    <section
      className=" my-5 detailsContainer"
      style={{ backgroundImage: 'url("assets/images/banner/tradition-v2.webp")' }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12 d-flex justify-content-end">
            <div className="detailxBox ">
              <h2 className="h1">Tradition</h2>
              <p>
                With a history spanning over four decades, our organization has
                grown significantly in size, innovation, and product
                development. Our commitment to quality and customer service has
                been key to our success throughout the years.
              </p>
              <Link href="/about-us" className="detail-more">
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
