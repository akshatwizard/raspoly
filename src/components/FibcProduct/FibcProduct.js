import React from "react";
import Link from "next/link";
import { FIBC_PAGES } from "./data";

// Shared layout for the FIBC sub-pages (U-Panel, Four-Panel, Loop, Type B/C/D).
export default function FibcProduct({ slug }) {
  const d = FIBC_PAGES[slug];
  return (
    <div className="fp">
      <main className="page">
        <div className="breadcrumb">
          <Link href="/products">Products</Link> &nbsp;/&nbsp; <Link href="/fibc">Big Bags / FIBC</Link> &nbsp;/&nbsp; <span>{d.crumb}</span>
        </div>

        <section className="hero">
          <div>
            <div className="eyebrow">Bulk Packaging Solutions</div>
            <h1>{d.h1}</h1>
            <p className="subtitle">{d.subtitle}</p>
            {d.intro.map((p) => (
              <p className="intro" key={p.slice(0, 30)}>{p}</p>
            ))}
            <div className="pills">
              {d.pills.map((p) => (
                <span className="pill" key={p}>{p}</span>
              ))}
            </div>
          </div>
          <div className="product-visual">
            <img src={d.image} alt={d.alt} width="640" height="480" fetchPriority="high" />
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2>Key Features</h2>
            <p>Practical design details for everyday bulk packaging operations.</p>
          </div>
          <div className="features">
            {d.features.map(([icon, title, text]) => (
              <article className="feature" key={title}>
                <div className="feature-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section applications">
          <div className="app-panel">
            <h2>{d.panel[0]}</h2>
            <p>{d.panel[1]}</p>
          </div>
          <div className="app-list">
            {d.list.map((x) => (
              <div className="app-item" key={x}>
                <span className="check">✓</span>
                <span>{x}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="cta">
          <div>
            <h2>{d.cta[0]}</h2>
            <p>{d.cta[1]}</p>
          </div>
          <Link href="/contact">Contact RAS Polytex ↗</Link>
        </section>
        {d.note ? <div className="note">{d.note}</div> : null}
      </main>
    </div>
  );
}
