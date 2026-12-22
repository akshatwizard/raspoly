import React from "react";
import { getBrand } from "@/config/getBrand";

export function generateMetadata({ params }) {
  const brand = getBrand(params);
  return {
    title: `Our Policies | ${brand.legalName}`,
    description:
      "Product Safety & Quality Policy, plus downloadable Quality, Product Safety & Quality, Food Safety & Quality and Environment policy documents.",
  };
}

const DOCS = [
  {
    title: "Quality Policy",
    file: "/assets/policies/Quality-Policy.pdf",
    size: "385 KB",
    tag: "ISO 9001",
    text: "Our commitment to consistent FIBC quality: customer and statutory requirements, controlled processes, material traceability, timely delivery and continual improvement.",
  },
  {
    title: "Product Safety & Quality Policy",
    file: "/assets/policies/Product-Safety-and-Quality-Policy.pdf",
    size: "343 KB",
    text: "Good Manufacturing Practices and our Product Safety Management System, covering product defence, regulatory and customer compliance and staff training.",
  },
  {
    title: "Food Safety & Quality Policy",
    file: "/assets/policies/Food-Safety-and-Quality-Policy.pdf",
    size: "324 KB",
    text: "Food-safety commitments for our woven fabrics, sacks and jumbo bags: compliance, agreed customer requirements, communication and continual improvement.",
  },
  {
    title: "Environment Policy",
    file: "/assets/policies/Environment-Policy.pdf",
    size: "392 KB",
    tag: "ISO 14001:2015",
    text: "Pollution prevention, waste and resource reduction, renewable energy and environmental responsibility across our teams, suppliers and customers.",
  },
];

export default function page() {
  return (
    <>
      <section className="sectionContainer bg-light">
        <div className="container">
          <div className="section-title-wrap without-tab mb-5">
            <h2 className="section-title mb-3">
              Product Safety & Quality Policy{" "}
            </h2>
          </div>
          <div className="row">
            <div className="col-lg-7">
              <h4>PRODUCT SAFETY AND QUALITY POLICY </h4>
              <p>
                RAS POLYTEX is committed to manufacture & serve all its
                customers and market to which it caters, a safe, authentic and
                quality finished Products. To achieve our commitment RAS POLYTEX
                will
              </p>
              <ol>
                <li>
                  Ensure implementation & improvement of Current Good
                  Manufacturing Practices (GMP), and Product Safety Management
                  System (PSMS).
                </li>
                <li>
                  Ensure conformance to all Statutory, Regulatory and Customer
                  requirements in country of manufacture and country of sale.
                </li>
                <li>
                  Continually review & improve our Management Systems to improve
                  our processes, products and resources to address ever-changing
                  requirement of customers.
                </li>
                <li>
                  Develop product safety culture and product defense and train
                  all our employees on importance and implementation of Quality,
                  integrity & Product Safety Management Systems.{" "}
                </li>
                <li>
                  Eliminating/ minimizing all possible product safety, quality,
                  and adulteration or substitution related hazards at all
                  stages.{" "}
                </li>
                <li>
                  Communicate all our employees and stake holders our policies &
                  proceduresthrough various means and from time to time.
                </li>
              </ol>
            </div>
            <div className="col-lg-5">
              <img loading="lazy" decoding="async" src="/assets/images/about/policy.jpeg" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="policy-docs">
        <div className="container">
          <div className="section-title-wrap without-tab mb-3">
            <h2 className="section-title mb-3">Policy Documents</h2>
          </div>
          <p className="policy-docs__intro">
            The signed copies of our management policies are available to view
            or download as PDF files.
          </p>
          <div className="policy-docs__grid">
            {DOCS.map((d) => (
              <article className="policy-doc" key={d.title}>
                <span className="policy-doc__icon" aria-hidden="true">
                  PDF
                </span>
                <div className="policy-doc__body">
                  <h3 className="policy-doc__title">{d.title}</h3>
                  {d.tag && <span className="policy-doc__tag">{d.tag}</span>}
                  <p className="policy-doc__text">{d.text}</p>
                  <p className="policy-doc__meta">
                    PDF document · 1 page · {d.size}
                  </p>
                  <div className="policy-doc__actions">
                    <a
                      className="policy-doc__btn policy-doc__btn--primary"
                      href={d.file}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View PDF
                    </a>
                    <a
                      className="policy-doc__btn policy-doc__btn--ghost"
                      href={d.file}
                      download
                    >
                      Download
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
