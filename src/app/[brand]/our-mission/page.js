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
  return pageMetadata(params, "/our-mission");
}

const COMMITMENTS = [
  {
    title: "Delivering Consistent Quality",
    text: "We strive to maintain high standards across every stage of manufacturing through process control, quality management and continuous improvement. Our objective is to ensure that every product reflects our commitment to reliability, performance and customer satisfaction.",
  },
  {
    title: "Understanding and Exceeding Customer Expectations",
    text: "Our customers are at the centre of our business. We aim to understand their specific requirements and provide suitable, customised packaging solutions that support their operations and business objectives.",
  },
  {
    title: "Encouraging Innovation and Continuous Improvement",
    text: "We are committed to investing in technology, modern machinery, research and development, and improved manufacturing techniques. By continuously upgrading our capabilities, we aim to enhance product performance, manufacturing efficiency and overall customer experience.",
  },
  {
    title: "Promoting Sustainable Manufacturing",
    text: "We aim to minimise waste, optimise resource utilisation and encourage recycling throughout our operations. Through the development of recycled PP products, renewable energy utilisation and responsible water management, we work towards supporting a circular economy.",
  },
];

export default function page() {
  return (
    <div className="ap">
      <AboutHero
        title="Our Mission"
        current="Our Mission"
        subtitle="Delivering Quality. Inspiring Innovation. Building Trust."
        image="/assets/images/banner/slider-2.jpg"
      />

      <section className="ap-sec">
        <div className="container ap-split">
          <div className="ap-split__text">
            <p>
              Our mission at RAS Polytex is to manufacture and deliver
              high-quality, dependable and innovative flexible packaging
              solutions that meet the diverse requirements of customers across
              domestic and international markets.
            </p>
            <p>
              Since our beginning in 1983, we have believed in continuous
              improvement, responsible manufacturing and the importance of
              building strong relationships. We are committed to combining our
              manufacturing expertise, advanced technology and customer-focused
              approach to deliver products that create meaningful value.
            </p>
          </div>
          <div className="ap-split__media">
            <Pic
              src="/assets/images/FIBC/01.jpg"
              alt="Rows of FIBC bags on pallets ready for dispatch"
              w={1600}
              h={992}
            />
          </div>
        </div>
      </section>

      <section className="ap-sec ap-sec--grey">
        <div className="container">
          <h2 className="ap-h2 ap-h2--center">
            <span>Our Commitments</span>
          </h2>

          <div className="ap-commit">
            {COMMITMENTS.map((c, i) => (
              <article className="ap-commit__card" key={c.title}>
                <span className="ap-num ap-num--lg">{i + 1}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </article>
            ))}

            <article className="ap-commit__card ap-commit__card--wide">
              <span className="ap-num ap-num--lg">5</span>
              <div>
                <h3>Empowering Our People</h3>
                <p>
                  We believe that our people are one of our greatest strengths.
                  Our mission is to foster a safe, supportive and growth-oriented
                  working environment where experience, skills, teamwork and
                  innovation contribute to organisational excellence.
                </p>
                <Pic
                  className="ap-commit__photo"
                  src="/assets/images/about/team-photo.webp"
                  alt="The RAS Polytex team"
                  w={1074}
                  h={604}
                />
              </div>
            </article>

            <article className="ap-commit__card ap-commit__card--wide">
              <span className="ap-num ap-num--lg">6</span>
              <div>
                <h3>Building Long-Term Relationships</h3>
                <p>
                  We are dedicated to developing lasting partnerships with
                  customers, suppliers, employees and stakeholders through
                  transparency, trust, ethical business practices and consistent
                  service.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="ap-sec">
        <div className="container ap-split ap-split--rev ap-split--center">
          <div className="ap-split__media ap-split__media--stack">
            <Pic
              src="/assets/images/about/oxygen.jpg"
              alt="Visit to the oxygen plant"
              w={1600}
              h={721}
            />
            <Pic
              src="/assets/images/about/student.png"
              alt="Education support for underprivileged children"
              w={1600}
              h={400}
            />
          </div>
          <div className="ap-split__text">
            <h2 className="ap-h2 ap-h2--num">
              <span className="ap-num ap-num--lg">7</span>
              Contributing to Society and the Environment
            </h2>
            <p>
              We recognise our responsibility towards the communities and
              environment around us. Through initiatives that promote recycling,
              education, tree plantation and environmental awareness, we aim to
              create a positive impact beyond our manufacturing operations.
            </p>
          </div>
        </div>
      </section>

      <AboutQuote>
        At RAS Polytex, our mission is not simply to manufacture packaging
        products, but to deliver solutions that inspire confidence, strengthen
        partnerships and contribute to a more sustainable future.
      </AboutQuote>

      <AboutCta
        title="Let’s work together"
        text="Contact us to discuss your packaging requirements."
      />
      <AboutExplore current="mission" />
    </div>
  );
}
