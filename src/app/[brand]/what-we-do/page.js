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
        title="What We Do"
        current="What We Do"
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
              src="/assets/images/banner/slider-5.jpg"
              alt="FIBC bulk bags suspended in the RAS Polytex warehouse"
              w={1600}
              h={860}
            />
          </div>
        </div>
      </section>

      <section className="ap-sec ap-sec--grey">
        <div className="container ap-split ap-split--rev">
          <div className="ap-split__media">
            <Pic
              src="/assets/images/banner/slider-loom.webp"
              alt="Circular looms weaving polypropylene fabric"
              w={1536}
              h={1024}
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
              src="/assets/images/about/types-bcd-bags.webp"
              alt="Type B, Type C and Type D FIBC bags on pallets"
              w={1400}
              h={830}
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
