import React from "react";
import { getBrand } from "@/config/getBrand";

export function generateMetadata({ params }) {
  const brand = getBrand(params);
  return {
    title: `Type B, C and D FIBC Bags | ${brand.legalName}`,
    description:
      "Type B, Type C and Type D FIBC bulk bags with electrostatic protection for dry, combustible materials — brush discharge protection, groundable conductive bags and static dissipative bags.",
  };
}

const TYPES = [
  {
    id: "type-b",
    name: "Type B FIBC Bags",
    subtitle: "Protection Against Propagating Brush Discharges",
    paras: [
      "Type B FIBC Bags are specially designed to provide enhanced electrostatic protection during the handling, storage, and transportation of dry, combustible materials. Manufactured using specially selected fabrics with low breakdown voltage, these bags help reduce the risk of energetic propagating brush discharges that could potentially ignite flammable dust or gases.",
      "Their specialized construction helps minimize electrostatic discharge hazards in suitable industrial environments where combustible powders are handled. Type B bags are particularly suitable for applications requiring controlled electrostatic performance without the use of conductive grounding systems.",
    ],
    features: [
      "Low breakdown voltage fabric construction.",
      "Helps prevent energetic propagating brush discharges.",
      "Suitable for handling dry, combustible powders.",
      "Designed to reduce electrostatic ignition risks.",
      "Reliable packaging solution for selected industrial applications.",
    ],
  },
  {
    id: "type-c",
    name: "Type C FIBC Bags",
    subtitle: "Groundable Conductive Bulk Bags",
    paras: [
      "Type C FIBC Bags are engineered with conductive fabrics and interconnected conductive threads to provide a controlled path for dissipating static electricity during filling, handling, and discharge operations. These specialized bulk bags are designed to safely transfer accumulated electrostatic charges to the ground when properly connected to a verified grounding point.",
      "Ideal for industrial environments where flammable gases, vapours, or combustible dust may be present, Type C bags offer an effective electrostatic protection solution when used with proper grounding procedures. Their conductive construction supports safer material handling while maintaining the strength, durability, and functionality required for bulk packaging applications.",
    ],
    features: [
      "Manufactured using conductive fabric and interconnected threads.",
      "Designed for effective electrostatic charge dissipation.",
      "Requires proper grounding during operation.",
      "Suitable for selected hazardous-area applications.",
      "Helps minimize electrostatic discharge risks.",
      "Durable construction for industrial bulk material handling.",
    ],
  },
  {
    id: "type-d",
    name: "Type D FIBC Bags",
    subtitle: "Static Dissipative Bulk Bags Without Grounding",
    paras: [
      "Type D FIBC Bags are designed with advanced static-dissipative fabrics that help control and dissipate electrostatic charges without requiring a conventional grounding connection. Their specialized fabric technology allows accumulated static electricity to dissipate through controlled discharge mechanisms, helping reduce the possibility of dangerous sparks during material handling.",
      "These bags are particularly useful in industrial applications involving combustible powders and potentially flammable environments where grounding connections may be difficult to maintain. Combining electrostatic protection with practical handling convenience, Type D FIBCs offer a reliable bulk packaging solution for suitable industrial operations.",
    ],
    features: [
      "Manufactured using specialized static-dissipative fabrics.",
      "No conventional grounding connection required.",
      "Designed to reduce electrostatic discharge hazards.",
      "Helps prevent incendive spark discharges under specified conditions.",
      "Suitable for selected combustible material handling applications.",
      "Combines operational convenience with reliable bulk packaging performance.",
    ],
  },
];

export default function Page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-4">
          <h1 className="section-title mb-3">Type B, C and D FIBC Bags</h1>
        </div>

        {TYPES.map((t) => (
          <div
            key={t.id}
            id={t.id}
            className="bg-light p-4 p-lg-5 rounded-4 mb-4"
          >
            <h2 style={{ color: "#233382", marginBottom: "6px" }}>{t.name}</h2>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                color: "#2e7d32",
                marginBottom: "18px",
              }}
            >
              {t.subtitle}
            </h3>
            {t.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <strong>Key Features:</strong>
            <ul className="types-feature-list mt-2 mb-0">
              {t.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        ))}

        <img
          src="/assets/images/about/types-bcd-bags.webp"
          alt="Type B, Type C and Type D FIBC bags"
          className="w-100 rounded-4 mt-4"
          width="1400"
          height="830"
          style={{ height: "auto" }}
          loading="lazy"
        />
      </div>
    </section>
  );
}
