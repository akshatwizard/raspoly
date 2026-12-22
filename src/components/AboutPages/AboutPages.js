import React from "react";
import Link from "next/link";

// Shared building blocks for the About Us sub-pages
// (What We Do, Why Choose RAS Polytex, Our Vision, Our Mission).
// Server components only: no client state needed.

export const ABOUT_TABS = [
  { key: "who", label: "Who We Are", href: "/about-us" },
  { key: "what", label: "What We Do", href: "/what-we-do" },
  { key: "why", label: "Why Choose RAS Polytex", href: "/why-choose-ras-polytex" },
  { key: "vision", label: "Our Vision", href: "/our-vision" },
  { key: "mission", label: "Our Mission", href: "/our-mission" },
  { key: "policies", label: "Our Policies", href: "/product-policy" },
];

export function AboutHero({ title, current, subtitle, image }) {
  return (
    <section
      className="ap-hero"
      style={{ backgroundImage: `url("${image}")` }}
    >
      <div className="container">
        <nav className="ap-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/about-us">About Us</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{current}</span>
        </nav>
        <h1 className="ap-hero__title">{title}</h1>
        <p className="ap-hero__sub">{subtitle}</p>
      </div>
    </section>
  );
}

export function AboutCta({ title, text }) {
  return (
    <section className="ap-cta">
      <div className="container ap-cta__in">
        <div>
          <h2 className="ap-cta__title">{title}</h2>
          <p className="ap-cta__text">{text}</p>
        </div>
        <div className="ap-cta__btns">
          <Link href="/contact" className="ap-btn ap-btn--solid">
            Contact Us
          </Link>
          <Link href="/products" className="ap-btn ap-btn--ghost">
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}

export function AboutExplore({ current }) {
  return (
    <section className="ap-explore">
      <div className="container">
        <h2 className="ap-explore__title">
          <span>Explore RAS Polytex</span>
        </h2>
        <ul className="ap-explore__tabs">
          {ABOUT_TABS.map((t) => (
            <li key={t.key}>
              <Link
                href={t.href}
                className={t.key === current ? "is-active" : undefined}
                aria-current={t.key === current ? "page" : undefined}
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutQuote({ children }) {
  return (
    <section className="ap-quote-wrap">
      <div className="container">
        <p className="ap-quote">{children}</p>
      </div>
    </section>
  );
}

export function Chips({ items }) {
  return (
    <ul className="ap-chips">
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}

export function Pic({ src, alt, w, h, className }) {
  return (
    <img
      className={`ap-pic ${className || ""}`}
      src={src}
      alt={alt}
      width={w}
      height={h}
      loading="lazy"
      decoding="async"
    />
  );
}
