import React from "react";
import ContactForm from "@/components/ContactForm/ContactForm";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/contact");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h1 className="section-title mb-3">Contact US</h1>
        </div>
        <div className="row row-gap-4">
          <div className="col-lg-7 col-md-6 col-12">
            <section className="contact-us">
              <div className="contact-wrapper position-relative overflow-hidden">
                <div className="row">
                  <div className="col-lg-8">
                    <ContactForm />
                  </div>
                  <img loading="lazy" decoding="async"
                    className="contact-bg d-none d-lg-block"
                    src="https://codewithshabbir.github.io/Positivus/assets/images/contact-bg.png"
                    alt="Contact Background"
                  />
                </div>
              </div>
            </section>
          </div>
          <div className="col-lg-5 col-md-6 col-12">
            <h2 className="h1">RAS Polytex PVT LTD</h2>
            <p className="mt-4">
              <span style={{ fontWeight: "700" }}>Office:</span> B-Block, 8th
              Floor, Vinayak Plaza Maldahiya Crossing, Varanasi – 221002 UP,
              INDIA
            </p>
            <p style={{ margin: "0" }}>
              <span style={{ fontWeight: "700" }}>Email:-</span>{" "}
              <a href="mailto:sales@raspoly.com">sales@raspoly.com</a>
            </p>
            <p style={{ margin: "0" }}>
              <span style={{ fontWeight: "700" }}>Works:-</span> D-4, Industrial
              Area, Ramnagar Chanduali – 221110, UP, INDIA
            </p>
            <div className="contact-actions">
              <a href="mailto:sales@raspoly.com" className="contact-actions__btn contact-actions__btn--solid">
                Email us
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Vinayak+Plaza+Maldahiya+Crossing+Varanasi"
                className="contact-actions__btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open office in Maps
              </a>
            </div>
            <p className="contact-note">We reply within one business day.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
