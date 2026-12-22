import React from "react";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/tunnel-bags");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="row">
          <div className="section-title-wrap without-tab">
            <h1 className="section-title mb-3">Tunnel Bags</h1>
          </div>

          <div
            className="col-lg-8  justify-content-center"
            style={{ display: "flex", flexDirection: "column" }}
          >
            <h5>Tunnel Lift Bags</h5>
            <p>
              Tunnel Lift Builders Bags have been specially designed for use
              with fork lift trucks. The two continuous tunnels run along the
              sides of the bag allowing for easy loading onto truck forks.
            </p>
          </div>
          <div className="col-lg-4 col-md-5 col-12 mt-5 d-flex align-items-center justify-content-center">
            <div className="image-content d-flex align-items-center justify-content-center">
              <img loading="lazy" decoding="async"
                src="/assets/images/FIBC/tunnel.jpeg"
                alt="Tunnel Lift FIBC Bags"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
