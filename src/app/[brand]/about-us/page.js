import React from "react";
import ReadMore from "@/components/ReadMore/ReadMore";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/about-us");
}


export default function page() {
  return (
    <>
      <section className="sectionContainer">
        <div className="container">
          <div className="section-title-wrap without-tab mb-5">
            <h1 className="section-title mb-3">We at raspoly</h1>
          </div>
          <div className="row">
            <ReadMore className="col-lg-12 col-md-12 col-12" height={300}>
              <p>
                Shri Ramesh Chaudhary, our founder, began the journey of the RAS
                Group in 1983 with a single stitching machine for making jute
                bags. Over time, we grew organically, constantly adapting to
                changes. In 1994, recognizing the rise of polypropylene, we
                expanded into this segment with one 100Kg/hr Tape Line and 10
                looms, driven by the vision of becoming a trusted provider of
                diverse flexible packaging solutions.
              </p>
              <p>
                Each year, we invested in the latest technologies, broadened our
                product portfolio, and expanded our production capacities to
                stay competitive and remain a company with youthful energy and
                rich experience. We diversified our locations and integrated
                backward processes, helping us control costs and improve
                management. These efforts have shaped the successful company we
                are today, and our journey continues as we embrace necessary
                changes to better serve the global market.
              </p>
              <p>
                As an environmentally conscious organization, we believe in
                giving back to society. All our economic decisions are guided by
                this principle. We are committed to sustainability and the
                circular economy, investing in recycling initiatives long before
                countries introduced regulations for recycled products. Today,
                we are certified to manufacture products using up to 100%
                recycled materials, achieved through state-of-the-art recycling
                equipment and in-house research. Our trademark 'Replast'
                distinguishes our recycled products, and we are currently
                applying for patents on several innovations. All our products
                are manufactured using green electricity generated from our
                solar plants.
              </p>

              {/* <p>
                In 2014, on the birth anniversary of Mahatma Gandhi, we launched
                'Little Leaf,' an initiative aimed at promoting recycling and
                supporting education. This not-for-profit endeavor reinvests all
                proceeds into its mission. We truly believe that the purpose of
                business is to make society a better place to live.
              </p> */}

              <p>
                Our customers are our driving force, echoing Mahatma Gandhi’s
                words:{" "}
                <strong>
                  {" "}
                  "A customer is the most important visitor on our premises. He
                  is not dependent on us, we are dependent on him. He is not an
                  interruption in our work, he is the purpose of it. He is not
                  an outsider in our business, he is part of it. We are not
                  doing him a favor by serving him, he is doing us a favor by
                  giving us the opportunity to do so."
                </strong>
              </p>
            </ReadMore>
          </div>
        </div>
      </section>

      <section className="sectionContainer bg-light">
        <div className="container">
          <div className="row row-gap-5 ">
            <div className="col-lg-3 col-md-3"></div>
            
            <div className="col-lg-6 col-md-6 col-12">
              <img loading="lazy" decoding="async"
                src="/assets/images/about/5.jpg"
                alt="About Us: Packaging Manufacturer Since 1983"
                className="rounded"
              />
            </div>
            <div className="col-lg-3 col-md-3"></div>
          </div>
        </div>
      </section>

      <section className="sectionContainer leadership">
        <div className="container">
          <div className="section-title-wrap without-tab mb-5">
            <h2 className="section-title mb-3">Leadership – The Next Generation</h2>
          </div>

          <div className="lead-person">
            <div className="lead-person__media">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/images/about/amit-choudhary.webp"
                alt="Mr. Amit Chaudhary, Director, RAS Polytex"
                width="400"
                height="400"
              />
            </div>
            <div className="lead-person__body">
              <h3>Mr. Amit Chaudhary <span>Director</span></h3>
              <p>
                Mr. Amit Chaudhary, a qualified Chartered Accountant by
                profession, plays an important role in the continued growth and
                development of RAS Polytex. With his strong financial
                understanding, strategic vision and extensive business
                experience, he contributes to strengthening the company's
                operations and long-term business relationships. His focus on
                business excellence, financial discipline and sustainable growth
                helps the company move forward while maintaining its commitment
                to quality and customer satisfaction.
              </p>
            </div>
          </div>

          <div className="lead-person lead-person--rev">
            <div className="lead-person__media">
              <div className="lead-person__placeholder" role="img" aria-label="Photo of Mr. Gautam Chaudhary coming soon">
                <i className="fa fa-user" aria-hidden="true"></i>
                <span>Photo coming soon</span>
              </div>
            </div>
            <div className="lead-person__body">
              <h3>Mr. Gautam Chaudhary <span>Director</span></h3>
              <p>
                Mr. Gautam Chaudhary brings a progressive business approach and
                strong management capabilities to RAS Polytex. With his academic
                background from Banaras Hindu University (BHU) and an MBA
                qualification, he contributes to business strategy, management
                and organisational development. His forward-thinking approach,
                focus on operational excellence and commitment to innovation
                support the company's continued expansion and evolving presence
                in the global packaging industry.
              </p>
            </div>
          </div>

          <div className="lead-legacy">
            <h3>A Legacy of Experience, A Vision for the Future</h3>
            <p>
              Together, the leadership of RAS Polytex represents a blend of
              entrepreneurial experience, professional expertise and
              forward-looking vision. Building on the foundation established by
              Shri Ramesh Chaudhary, the next generation continues to strengthen
              the company's capabilities, embrace innovation and create lasting
              value for customers and business partners worldwide.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
