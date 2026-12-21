"use client";
import React, { useEffect, useRef, useState } from "react";

// Policy text is typed from the signed originals (kept word-for-word).
const POLICIES = [
  {
    id: "quality",
    tab: "Quality Policy",
    title: "Quality Policy",
    pdf: "/assets/policies/Quality-Policy.pdf",
    body: (
      <>
        <p>
          We are committed to manufacturing and supplying Flexible Intermediate
          Bulk Container (FIBC) bags that consistently meet customer
          requirements, applicable statutory and regulatory requirements, and
          relevant international quality standards.
        </p>
        <p>To achieve this commitment, we shall:</p>
        <ul>
          <li>
            Manufacture FIBC bags that are safe, reliable, and fit for intended
            use, complying with specified Safe Working Load (SWL), Safety Factor
            (SF), and customer specifications.
          </li>
          <li>
            Ensure consistent product quality through controlled manufacturing
            processes, standard operating procedures, and inspections at all
            stages.
          </li>
          <li>
            Use approved raw materials and maintain full traceability of
            materials and finished products.
          </li>
          <li>
            Enhance customer satisfaction through timely delivery, effective
            communication, and prompt handling of customer feedback and
            complaints.
          </li>
          <li>
            Continually improve the effectiveness of the Quality Management
            System in accordance with ISO 9001 requirements.
          </li>
          <li>
            Develop employee competence, awareness, and involvement through
            training and accountability.
          </li>
          <li>
            Establish, monitor, and review quality objectives to support
            continual improvement.
          </li>
        </ul>
        <p>
          This Quality Policy is communicated, understood, and implemented at
          all levels of the organization and is reviewed periodically to ensure
          its continued suitability and alignment with the organization&rsquo;s
          strategic direction.
        </p>
        <p className="policy-sign">
          Authorized by: Top Management
          <br />
          Place: Varanasi
        </p>
      </>
    ),
  },
  {
    id: "product-safety",
    tab: "Product Safety & Quality Policy",
    title: "Product Safety and Quality Policy",
    pdf: "/assets/policies/Product-Safety-and-Quality-Policy.pdf",
    body: (
      <>
        <p>
          RAS POLYTEX is committed to manufacture &amp; serve all its customers
          and market to which it caters, a safe, authentic and quality finished
          Products. To achieve our commitment RAS POLYTEX will-
        </p>
        <ol>
          <li>
            Ensure implementation &amp; improvement of Current Good
            Manufacturing Practices (GMP), and Product Safety Management System
            (PSMS)
          </li>
          <li>
            Ensure conformance to all Statutory, Regulatory and Customer
            requirements in country of manufacture and country of sale.
          </li>
          <li>
            Continually review &amp; improve our Management Systems to improve
            our processes, products and resources to address ever-changing
            requirement of customers.
          </li>
          <li>
            Develop product safety culture and product defense and train all our
            employees on Importance and implementation of Quality, integrity
            &amp; Product Safety Management Systems.
          </li>
          <li>
            Eliminating/ minimizing all possible product safety, quality, and
            adulteration or substitution related hazards at all stages
          </li>
          <li>
            Communicate all our employees and stake holders our policies &amp;
            procedures through various means and from time to time.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "food-safety",
    tab: "Food Safety & Quality Policy",
    title: "Food Safety & Quality Policy",
    pdf: "/assets/policies/Food-Safety-and-Quality-Policy.pdf",
    body: (
      <>
        <p>
          RAS POLYTEX Pvt. Ltd Is engaged in manufacturing and supply of
          Manufacture and Supply of HDPE/PP Woven Fabrics, Sacks and Allied
          Products, BOPP Laminated Woven Bags, Bale Wraps, Jumbo Bags and
          Multifilament Yarn.
        </p>
        <p>We are committed for:</p>
        <ol>
          <li>
            Compliance to statutory and regulatory regulatory requirement and
            meeting needs and expectations of interested parties
          </li>
          <li>Conformance to mutually agreed food safety requirement of customers</li>
          <li>Maintaining effective internal and external communication System.</li>
          <li>Continually improving the food safety management system.</li>
          <li>
            Identification of every changing needs and ensuring competencies of
            the team related to food safety
          </li>
        </ol>
        <p>
          This food safety policy communicated throughout the organization of
          the organization understood by all concerned and applied in all areas
          of the organization.
        </p>
        <p>
          The policy is reviewed periodically in management review Meeting for
          its suitability. This policy is available to interested parties.
        </p>
        <p className="policy-sign">Managing Director</p>
      </>
    ),
  },
  {
    id: "environment",
    tab: "Environment Policy",
    title: "Environment Policy",
    badge: "ISO 14001:2015",
    pdf: "/assets/policies/Environment-Policy.pdf",
    body: (
      <>
        <p>
          RAS Polytex is committed to protecting the local and global
          environment of the Earth. To minimize environmental impacts
          concerning our activities, products and services, we shall:-
        </p>
        <ul>
          <li>
            Comply with applicable legal requirements and other requirements to
            which the Company subscribes which relate to its environmental
            aspects.
          </li>
          <li>
            To include the consideration of environmental issues in all business
            strategies and initiatives.
          </li>
          <li>
            RAS Polytex senior management are committed to ensure that
            protection of the environment is firmly embedded in both the
            company&apos;s and all employees culture and will endeavor to
            influence its suppliers and customers in a similar strategic
            environmental manner
          </li>
          <li>
            Prevent pollution, reduce waste and minimize the consumption of
            resources and focus more on renewable sources of energy.
          </li>
          <li>
            Consider the wider global impact of all our activities including
            those of our suppliers customers and other stakeholders.
          </li>
          <li>
            Educate, train and motivate employees to carry out tasks in an
            environmentally responsible manner and ensure that a continuous
            professional development strategy remains core to our business
            goals
          </li>
          <li>Encourage environmental protection among suppliers and subcontractors.</li>
          <li>
            To investigate the feasibility of influencing its suppliers,
            customers and third parties with consideration to life cycle impacts
            of their aspects. and activities
          </li>
          <li>Encourage and enhance biodiversity and ecology</li>
        </ul>
        <p>
          The Company is committed to continual improvement of environmental
          performance. This Policy will be communicated to all staff,
          contractors and suppliers, and be available to the public through
          selected media.
        </p>
        <p className="policy-sign">
          Endorsed by-
          <br />
          (Ramesh Kumar Chaudhary)
          <br />
          Director
        </p>
      </>
    ),
  },
];

export default function PolicyTabs() {
  const [active, setActive] = useState(POLICIES[0].id);
  const tabRefs = useRef({});

  // Deep links such as /product-policy#environment open that tab.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (POLICIES.some((p) => p.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const select = (id) => {
    setActive(id);
    try {
      window.history.replaceState(null, "", `#${id}`);
    } catch (e) {}
  };

  const onKeyDown = (e, index) => {
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % POLICIES.length;
    if (e.key === "ArrowLeft") next = (index - 1 + POLICIES.length) % POLICIES.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = POLICIES.length - 1;
    if (next === null) return;
    e.preventDefault();
    const id = POLICIES[next].id;
    select(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <div className="policy-tabs">
      <div className="policy-tablist" role="tablist" aria-label="Our policies">
        {POLICIES.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => (tabRefs.current[p.id] = el)}
            role="tab"
            type="button"
            id={`tab-${p.id}`}
            aria-selected={active === p.id}
            aria-controls={`panel-${p.id}`}
            tabIndex={active === p.id ? 0 : -1}
            className={`policy-tab${active === p.id ? " is-active" : ""}`}
            onClick={() => select(p.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {p.tab}
          </button>
        ))}
      </div>

      {POLICIES.map((p) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`panel-${p.id}`}
          aria-labelledby={`tab-${p.id}`}
          hidden={active !== p.id}
          className="policy-panel"
        >
          {p.badge && <span className="policy-badge">{p.badge}</span>}
          <h3 className="policy-title">{p.title}</h3>
          {p.body}
          <a
            className="policy-download"
            href={p.pdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download signed PDF
          </a>
        </div>
      ))}
    </div>
  );
}
