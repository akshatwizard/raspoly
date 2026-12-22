import React from "react";

const KEY_POINTS = [
  { title: "Hygienic Environment", icon: "M3 21V9l9-6 9 6v12h-6v-7H9v7H3z" },
  {
    title: "Foreign-Body Control",
    icon: "M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm-1 13l6-6-1.4-1.4L11 12.2 8.4 9.6 7 11l4 4z",
  },
  {
    title: "Food Safety System",
    icon: "M11 2v9H9V2H7v9H5V2H3v10a4 4 0 003 3.9V22h2v-6.1A4 4 0 0011 12V2h0zm6 0c-2 1.5-3 4-3 7s1 4.5 3 5v8h2V2h-2z",
  },
];

export default function Brcgs() {
  return (
    <section className="brcgs-section">
      <div className="container">
        <div className="brcgs-grid">
          <figure className="brcgs-media">
            <img
              src="/assets/images/about/brcgs-facility-v2.webp"
              alt="Upcoming BRCGS facility — hygienic FIBC unit for food and pharmaceutical packaging"
              width="1600"
              height="866"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="brcgs-content">
            <h2 className="brcgs-eyebrow">Upcoming BRCGS Facility</h2>
            <p className="brcgs-text">
              Our new hygienic FIBC unit is being designed in line with the{" "}
              <strong>BRCGS Global Standard for Packaging Materials</strong>,
              with clean-room conversion for food and pharmaceutical packaging
            </p>

            <ul className="brcgs-points">
              {KEY_POINTS.map((p) => (
                <li key={p.title}>
                  <span className="brcgs-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                      <path d={p.icon} />
                    </svg>
                  </span>
                  <span className="brcgs-point-title">{p.title}</span>
                </li>
              ))}
            </ul>

          </div>
        </div>
        <div className="brcgs-strip">
          <span className="brcgs-strip__tag">Under development</span>
          <p>
            With these measures, we aim to meet the requirements of the BRCGS
            Global Standard for Packaging Materials and further strengthen our
            commitment to product safety and quality.
          </p>
        </div>
      </div>
    </section>
  );
}
