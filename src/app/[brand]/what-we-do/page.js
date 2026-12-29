import React from "react";
import { pageMetadata } from "@/config/seo";
import {
  AboutHero,
  AboutCta,
  AboutExplore,
  AboutQuote,
  Chips,
  Pic,
} from "@/components/AboutPages/AboutPages";

export function generateMetadata({ params }) {
  return pageMetadata(params, "/what-we-do");
}

const PORTFOLIO = [
  "FIBC (Flexible Intermediate Bulk Containers)",
  "PP Woven Bags",
  "PP Fabrics",
  "BOPP Packaging",
  "Dunnage Bags",
  "Multifilament Yarns",
  "Geotextiles",
  "Tarpaulins",
  "Leno Bags",
  "Other specialised packaging solutions",
];

const CAPABILITIES = [
  "Polymer processing",
  "Yarn manufacturing",
  "Fabric weaving",
  "Lamination",
  "Printing",
  "Bag conversion",
];

const INDUSTRIES = [
  "Bulk material handling",
  "Agricultural packaging",
  "Construction materials",
  "Industrial applications",
  "Specialised packaging",
];

export default function page() {
  return (
    <div className="ap">
      <AboutHero
        title="Our Work"
        current="Our Work"
        subtitle="Comprehensive Flexible Packaging Solutions, Built on Quality and Innovation"
        image="/assets/images/banner/slider-tape-plant.webp"
      />

      <section className="ap-sec">
        <div className="container ap-split">
          <div className="ap-split__text">
            <p className="ap-eyebrow">Integrated Flexible Packaging Manufacturer</p>
            <p>
              At RAS Polytex, we deliver innovative, reliable and
              high-performance flexible packaging solutions for industries
              across the globe. With a legacy dating back to 1983, we have grown
              into an integrated manufacturing organisation that combines
              decades of industry experience with advanced technology,
              continuous innovation and a strong commitment to quality.
            </p>
            <p>Our product portfolio includes:</p>
            <Chips items={PORTFOLIO} />
            <p>
              Each product is developed with a focus on strength, durability,
              functionality and application-specific requirements.
            </p>
          </div>
          <div className="ap-split__media">
            <Pic
              src="/assets/images/about/whatwedo-1-v2.webp"
              alt="Tape extrusion plant at RAS Polytex"
              w={520}
              h={440}
            />
          </div>
        </div>
      </section>

      <section className="ap-sec ap-sec--grey">
        <div className="container ap-split ap-split--rev">
          <div className="ap-split__media">
            <Pic
              src="/assets/images/about/whatwedo-2-v2.webp"
              alt="Stacks of woven polypropylene bags baled for dispatch"
              w={733}
              h={489}
            />
          </div>
          <div className="ap-split__text">
            <h2 className="ap-h2">Integrated Manufacturing Excellence</h2>
            <p>
              We believe that superior packaging begins with complete control
              over the manufacturing process. Our advanced infrastructure and
              backward-integrated production facilities enable us to manage
              multiple stages of manufacturing in-house, ensuring better process
              control, consistent quality and efficient production.
            </p>
            <p>
              Our integrated capabilities allow us to maintain precision and
              reliability throughout the production cycle:
            </p>
            <ol className="ap-steps">
              {CAPABILITIES.map((c, i) => (
                <li key={c}>
                  <span className="ap-num">{i + 1}</span>
                  {c}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="ap-sec">
        <div className="container ap-split">
          <div className="ap-split__text">
            <h2 className="ap-h2">Customised Solutions for Diverse Industries</h2>
            <p>
              Every industry has unique packaging requirements, and we
              understand that one solution does not fit every application. That
              is why we focus on developing customised packaging solutions based
              on product characteristics, handling requirements, storage
              conditions and transportation needs.
            </p>
            <p>
              Whether it is bulk material handling, agricultural packaging,
              construction materials, industrial applications or specialised
              packaging, we work towards delivering solutions that meet specific
              customer expectations.
            </p>
            <Chips items={INDUSTRIES} />
          </div>
          <div className="ap-split__media">
            <Pic
              src="/assets/images/about/whatwedo-3-v2.webp"
              alt="Cut and stacked woven polypropylene bag panels with stitched seams"
              w={770}
              h={513}
            />
          </div>
        </div>
      </section>

      <section className="ap-sec ap-sec--green">
        <div className="container ap-split ap-split--rev">
          <div className="ap-split__media">
            <Pic
              src="/assets/images/about/recycle-step-2.webp"
              alt="Team members sorting used polypropylene bags for recycling"
              w={900}
              h={506}
            />
          </div>
          <div className="ap-split__text">
            <h2 className="ap-h2">Innovation with Sustainability</h2>
            <p>
              At RAS Polytex, innovation goes beyond product development. We
              continuously work towards improving manufacturing processes,
              optimising resource utilisation and developing sustainable
              packaging alternatives.
            </p>
            <p>
              Through our Replast initiative, we manufacture products using up
              to 100% recycled PP materials, supported by specialised recycling
              technology and quality-focused processes.
            </p>
            <img
              className="ap-logo"
              src="/assets/images/logo/replast-logo.png"
              alt="Replast"
              width="160"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <AboutQuote>
        Our goal is simple: to make packaging stronger, smarter, more efficient
        and increasingly sustainable.
      </AboutQuote>

      <AboutCta
        title="Looking for the right packaging solution?"
        text="Tell us about your product and application, and our team will help you find the right fit."
      />
      <AboutExplore current="what" />
    </div>
  );
}
