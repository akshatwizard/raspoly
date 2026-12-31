import React from "react";
import { pageMetadata } from "@/config/seo";
import {
  AboutHero,
  AboutCta,
  AboutExplore,
  AboutQuote,
  Pic,
} from "@/components/AboutPages/AboutPages";

export function generateMetadata({ params }) {
  return pageMetadata(params, "/why-choose-ras-polytex");
}

const STATS = [
  ["1983", "Manufacturing Since"],
  ["1M+", "Sq. Ft. of Manufacturing Infrastructure"],
  ["40,000+", "Metric Tons Annual Production Capacity"],
  ["4", "Manufacturing Locations in India"],
];

const CARDS = [
  {
    icon: "fa-history",
    title: "Over Four Decades of Industry Experience",
    text: "Our journey began in 1983, and since then we have continuously evolved with changing market requirements and technological advancements. Our experience gives us a deep understanding of packaging applications, industry challenges and customer expectations.",
  },
  {
    icon: "fa-industry",
    title: "Advanced Manufacturing Infrastructure",
    text: "Our manufacturing infrastructure spans over one million square feet and is supported by modern machinery and integrated production capabilities. With four manufacturing locations in India, we have the capacity and infrastructure to serve diverse customer requirements.",
  },
  {
    icon: "fa-cogs",
    title: "Integrated Production Facilities",
    text: "We believe in maintaining control over quality at every stage. Our backward-integrated manufacturing system enables us to manage almost the entire production process in-house, from raw material processing to finished packaging products. This supports consistency, operational efficiency and better production control.",
  },
  {
    icon: "fa-check-circle",
    title: "Commitment to Quality Standards",
    text: "Quality is at the heart of everything we manufacture. We follow structured quality management practices and hold ISO 9001, ISO 14001 and ISO 22000 certifications. Our focus is on delivering products that meet defined specifications and provide dependable performance in their intended applications.",
  },
  {
    icon: "fa-pencil-square-o",
    title: "Customised Packaging Solutions",
    text: "Different products and industries require different packaging specifications. Our technical expertise and manufacturing flexibility allow us to develop customised solutions according to customer requirements, including product dimensions, fabric specifications, construction and printing preferences.",
  },
  {
    icon: "fa-recycle",
    title: "Sustainable and Recycled Packaging",
    text: "Sustainability is an integral part of our manufacturing philosophy. Through our Replast initiative, we can manufacture PP packaging products using up to 100% recycled materials. We also use solar energy, rainwater harvesting and water recycling initiatives to improve resource efficiency.",
  },
  {
    icon: "fa-cubes",
    title: "Strong Production Capacity",
    text: "With an annual production capacity of over 40,000 metric tons, we have the manufacturing strength to support diverse requirements while maintaining our focus on quality and timely service.",
  },
  {
    icon: "fa-handshake-o",
    title: "Long-Term Customer Relationships",
    text: "We believe successful business relationships are built on trust, transparency and consistent performance. We go beyond supplying products: we focus on understanding customer needs, offering dependable support and building partnerships that grow over time.",
  },
];

export default function page() {
  return (
    <div className="ap">
      <AboutHero
        title="Our Strength"
        current="Our Strength"
        subtitle="The Right Combination of Experience, Technology, Quality and Trust."
        image="/assets/images/banner/slider-loom.webp"
      />

      <section className="ap-sec ap-sec--intro">
        <div className="container">
          <p className="ap-lead">
            In today’s competitive global market, choosing the right packaging
            partner is essential for maintaining product safety, operational
            efficiency and business growth. At RAS Polytex, we bring together
            more than four decades of manufacturing experience, advanced
            infrastructure and a customer-focused approach to deliver packaging
            solutions that businesses can rely on.
          </p>
          <p className="ap-lead ap-lead--strong">
            Here is what makes us different:
          </p>
        </div>
      </section>

      <section className="ap-stats">
        <div className="container">
          <ul className="ap-stats__grid">
            {STATS.map(([n, l]) => (
              <li key={l}>
                <span className="ap-stats__n">{n}</span>
                <span className="ap-stats__l">{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ap-sec ap-sec--grey">
        <div className="container">
          <div className="ap-cards">
            {CARDS.map((c, i) => (
              <article className="ap-card" key={c.title}>
                <span className="ap-card__no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ap-card__ico" aria-hidden="true">
                  <i className={`fa ${c.icon}`}></i>
                </span>
                <h2 className="ap-card__title">{c.title}</h2>
                <p>{c.text}</p>
              </article>
            ))}
          </div>

          <div className="ap-trio">
            <Pic
              src="/assets/images/about/whychoose-1-v2.webp"
              alt="Polypropylene yarn bobbins"
              w={674}
              h={449}
            />
            <Pic
              src="/assets/images/about/whychoose-2-v2.webp"
              alt="Yarn drawing line"
              w={648}
              h={432}
            />
            <Pic
              src="/assets/images/about/whychoose-3-v3.webp"
              alt="Team members checking woven polypropylene fabric"
              w={1200}
              h={800}
            />
          </div>
        </div>
      </section>

      <AboutQuote>
        At RAS Polytex, we don’t just manufacture packaging solutions – we
        deliver confidence, consistency and long-term value.
      </AboutQuote>

      <AboutCta
        title="Partner with a manufacturer you can rely on"
        text="Share your requirements with us and let's build a long-term partnership."
      />
      <AboutExplore current="why" />
    </div>
  );
}
