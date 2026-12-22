import React from "react";
import { getBrand } from "@/config/getBrand";

export function generateMetadata({ params }) {
  const brand = getBrand(params);
  return {
    title: `PPWR Compliance Bags | ${brand.legalName}`,
    description:
      "Polypropylene packaging aligned with the EU Packaging and Packaging Waste Regulation (PPWR – EU 2025/40): recyclability, recycled content, material efficiency and regulatory readiness.",
    alternates: { canonical: "/ppwr-compliance-bags" },
  };
}

export default function Page({ params }) {
  const company = getBrand(params).companyName;

  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-5">
          <h2 className="section-title mb-3">PPWR Compliance Bags</h2>
        </div>
        <div className="row mb-4">
          <div className="col-12">
            <strong>
              Meeting the Evolving Packaging Requirements of Europe
            </strong>
          </div>
        </div>

        <div className="row row-gap-4">
          <div className="col-lg-4 col-md-5 col-12 order-md-2">
            <img loading="lazy" decoding="async"
              src="/assets/images/ppwr-compliance-bags.webp"
              alt="Black woven polypropylene bag with green handles and a Reduce, Reuse, Recycle mark"
              className="w-100 rounded-4"
              width="960"
              height="1158"
              style={{ height: "auto" }}
            />
          </div>

          <div className="col-lg-8 col-md-7 col-12 order-md-1">
            <p>
              The European Union&apos;s Packaging and Packaging Waste Regulation
              (PPWR – EU 2025/40) establishes a new framework for packaging
              placed on the European market. It focuses on improving packaging
              recyclability, minimising packaging waste and increasing the use
              of recycled plastic in packaging.
            </p>
            <p>
              At {company}, we recognise the importance of these regulatory
              developments and are focused on aligning our packaging development
              and manufacturing processes with the evolving requirements of the
              European packaging industry.
            </p>

            <h3 className="mt-4 mb-3">
              Packaging Solutions for PPWR Requirements
            </h3>
            <p>
              Our approach focuses on the key regulatory considerations relevant
              to polypropylene packaging:
            </p>
            <ul className="mb-4">
              <li className="mb-2">
                <strong>Recyclability:</strong> Packaging design considerations
                that support recycling and material recovery.
              </li>
              <li className="mb-2">
                <strong>Recycled Plastic Content:</strong> Incorporation of
                recycled polypropylene in applicable packaging products.
              </li>
              <li className="mb-2">
                <strong>Material Efficiency:</strong> Optimising packaging
                materials while maintaining required product performance.
              </li>
              <li className="mb-2">
                <strong>Packaging Design:</strong> Considering material
                composition, structure and suitability for recycling.
              </li>
              <li className="mb-2">
                <strong>Regulatory Readiness:</strong> Working towards the
                applicable documentation and technical requirements for the
                European market.
              </li>
            </ul>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <h3 className="mb-3">Our Commitment to European Customers</h3>
            <p>
              We understand that packaging compliance is becoming an
              increasingly important consideration for businesses operating in
              Europe. We work with our customers to understand their packaging
              specifications, material requirements and relevant regulatory
              expectations.
            </p>
            <p>
              Our objective is to provide packaging solutions that address these
              considerations while delivering the strength, reliability and
              performance required for industrial applications.
            </p>

            <h3 className="mt-4 mb-3">Preparing for the Future of Packaging</h3>
            <p>
              As European packaging regulations continue to evolve, {company}{" "}
              remains committed to responsible product development,
              manufacturing improvements and supporting customers in their
              transition towards more sustainable packaging choices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
