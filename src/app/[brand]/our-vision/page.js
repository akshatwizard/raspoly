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
  return pageMetadata(params, "/our-vision");
}

export default function page() {
  return (
    <div className="ap">
      <AboutHero
        title="Our Vision"
        current="Our Vision"
        subtitle="Building a Sustainable Future Through Innovation and Excellence."
        image="/assets/images/banner/slider-5.jpg"
      />

      <section className="ap-sec ap-sec--intro">
        <div className="container">
          <p className="ap-lead">
            At RAS Polytex, our vision is to become a globally recognised and
            trusted name in flexible packaging by continuously advancing our
            manufacturing capabilities, embracing innovation and delivering
            solutions that create lasting value for customers and industries
            worldwide.
          </p>
          <p className="ap-lead">
            We envision a future where packaging is not just about protecting
            and transporting products, but also about improving efficiency,
            reducing environmental impact and supporting responsible industrial
            growth.
          </p>
        </div>
      </section>

      <section className="ap-sec ap-sec--grey">
        <div className="container ap-split">
          <div className="ap-split__text">
            <p className="ap-eyebrow">Innovation</p>
            <h2 className="ap-h2">Driving Innovation and Technological Advancement</h2>
            <p>
              We aspire to remain at the forefront of the flexible packaging
              industry by adopting advanced technologies, improving production
              processes and continuously exploring new possibilities in product
              development.
            </p>
            <p>
              Our focus is to create packaging solutions that meet evolving
              industry demands while maintaining high standards of quality,
              strength and reliability.
            </p>
          </div>
          <div className="ap-split__media">
            <Pic
              src="/assets/images/about/vision-yarn.webp"
              alt="Polypropylene yarn spools on a winding machine"
              w={576}
              h={382}
            />
          </div>
        </div>
      </section>

      <section className="ap-sec">
        <div className="container ap-split ap-split--rev">
          <div className="ap-split__media">
            <Pic
              src="/assets/images/about/vision-pallet.webp"
              alt="Palletised recycled polypropylene bags"
              w={576}
              h={384}
            />
          </div>
          <div className="ap-split__text">
            <p className="ap-eyebrow">Sustainability</p>
            <h2 className="ap-h2">Creating a More Sustainable Packaging Industry</h2>
            <p>
              We believe the future of packaging must be built around
              responsible resource utilisation and circular economy principles.
              Through recycling, the use of recycled materials, renewable energy
              and efficient manufacturing practices, we aim to contribute
              towards a more sustainable industrial ecosystem.
            </p>
            <p>
              Our commitment to sustainability is reflected in initiatives such
              as Replast, solar energy generation, rainwater harvesting and
              responsible waste management.
            </p>
          </div>
        </div>
      </section>

      <section className="ap-sec ap-sec--grey">
        <div className="container ap-split">
          <div className="ap-split__text">
            <p className="ap-eyebrow">Global Reach</p>
            <h2 className="ap-h2">Expanding Our Global Presence</h2>
            <p>
              With a strong manufacturing foundation in India, we aim to
              strengthen our presence in international markets by delivering
              dependable products, maintaining consistent standards and
              developing long-term relationships with customers across the
              world.
            </p>
          </div>
          <div className="ap-split__media ap-split__media--flat">
            <Pic
              src="/assets/images/map.jpeg"
              alt="World map showing RAS Polytex and the countries it ships to"
              w={2400}
              h={939}
            />
          </div>
        </div>
      </section>

      <section className="ap-sec">
        <div className="container ap-split ap-split--rev">
          <div className="ap-split__media">
            <Pic
              src="/assets/images/lib.jpeg"
              alt="A child looking at shelves of books"
              w={1024}
              h={700}
            />
          </div>
          <div className="ap-split__text">
            <p className="ap-eyebrow">People &amp; Society</p>
            <h2 className="ap-h2">Creating Value for People and Society</h2>
            <p>
              Our vision extends beyond business growth. We aspire to create a
              positive impact on the environment, our employees, customers and
              the communities in which we operate.
            </p>
            <p>
              Through responsible business practices and social initiatives, we
              strive to contribute towards a better future for generations to
              come.
            </p>
          </div>
        </div>
      </section>

      <AboutQuote>
        Our Vision is to move forward with purpose – where innovation drives
        progress, quality builds trust and sustainability shapes tomorrow.
      </AboutQuote>

      <AboutCta
        title="Share our vision for better packaging?"
        text="Talk to our team about dependable, sustainable packaging solutions."
      />
      <AboutExplore current="vision" />
    </div>
  );
}
