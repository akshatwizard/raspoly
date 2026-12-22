import React from "react";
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
                    <form action="">
                      <label className="mt-3" htmlFor="name">
                        Name
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Name"
                        id="name"
                      />

                      <label className="mt-3" htmlFor="email">
                        Email
                      </label>
                      <input
                        className="form-control"
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="Email"
                        id="email"
                      />

                      <label className="mt-3" htmlFor="message">
                        Message
                      </label>
                      <textarea
                        className="form-control"
                        placeholder="Message"
                        name="message"
                        id="message"
                      ></textarea>

                      <input
                        className="form-control mt-3 bg-dark text-white"
                        type="submit"
                        value="Send Message"
                      />
                    </form>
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
              <span style={{ fontWeight: "700" }}>Phone/Whatsapp:-</span>{" "}
              <a href="tel:+919236992823">+91 92369 92823</a>
            </p>
            <p style={{ margin: "0" }}>
              <span style={{ fontWeight: "700" }}>Tel:-</span>{" "}
              <a href="tel:+915422205200">0542-2205200</a>
            </p>
            <p style={{ margin: "0" }}>
              <span style={{ fontWeight: "700" }}>Works:-</span> D-4, Industrial
              Area, Ramnagar Chanduali – 221110, UP, INDIA
            </p>
            <div className="contact-actions">
              <a href="tel:+919236992823" className="contact-actions__btn contact-actions__btn--solid">
                Call us
              </a>
              <a
                href="https://wa.me/919236992823"
                className="contact-actions__btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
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
