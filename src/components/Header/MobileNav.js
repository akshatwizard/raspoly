"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Mobile / tablet navigation drawer (visible below the lg breakpoint only).
// Self-contained: no jQuery, state lives in React.
const PRIMARY = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      ["Who We Are", "/about-us"],
      ["What We Do", "/what-we-do"],
      ["Why Choose RAS Polytex", "/why-choose-ras-polytex"],
      ["Our Vision", "/our-vision"],
      ["Our Mission", "/our-mission"],
      ["Our Policies", "/product-policy"],
    ],
  },
];

const PRODUCTS = [
  {
    label: "Big Bags / FIBC",
    children: [
      ["FIBC", "/fibc"],
      ["U Panel Bags", "/u-panel-bags"],
      ["Four Panel Bags", "/four-panel-bags"],
      ["Circular / Tubular Bags", "/circular-bags"],
      ["Conical Bags", "/conical-bags"],
      ["Tunnel Bags", "/tunnel-bags"],
      ["Baffle Bags", "/baffle-bags"],
      ["Ventilated Bags", "/ventilated-bags"],
      ["One / Two Loop Bags", "/loop-bags"],
      ["Food Grade Bags", "/food-grade-bags"],
      ["Types B, C and D Bags", "/types-bags"],
      ["Flexi Tanks", "/flexi-bags"],
      ["UN Certified Bags", "/un-bags"],
    ],
  },
  {
    label: "Small Bags / PPW Bags",
    children: [
      ["PP Woven Bags", "/ppws"],
      ["Block Bottom Bags", "/adstar"],
      ["Leno Bags", "/leno"],
      ["BOPP Printed Bags", "/bopp"],
      ["Pinch Bottom Bags", "/pinch"],
      ["Dunnage Bags", "/dunnage-bags"],
      ["Laminated Bags", "/laminated-unlaminated"],
      ["Shopping Bags", "/shopping-bags"],
      ["Cargo Bags", "/cargo-bags"],
      ["Garden Bags", "/garden-bags"],
      ["Insect Repellent Bags", "/insect-bags"],
      ["Flame Retardant Bags", "/flame-bags"],
      ["Asbestos Bags", "/asbestos-bags"],
    ],
  },
  { label: "100% Recycled PP Bags", href: "/recycle-bags" },
  { label: "PPWR Compliance Bags", href: "/ppwr-compliance-bags" },
  { label: "PP Fabrics", href: "/pp-fabric" },
  {
    label: "Technical Textiles",
    children: [
      ["Geotextiles", "/geotextiles"],
      ["Pond Liners", "/pondlinear"],
      ["Roof Underlayment", "/roofunderlayment"],
      ["Lumber Wrap", "/lumber-wrap"],
      ["Tarpaulins", "/tarpauline"],
    ],
  },
  { label: "MF Yarn", href: "/multifilament-yarn" },
  {
    label: "Ink / Masterbatch",
    children: [
      ["Ink and Reducers", "/ink-reducers"],
      ["Masterbatch", "/masterbatch"],
    ],
  },
];

const COMPANY = [
  { label: "Sustainability", href: "/sustanibility" },
  { label: "Certification", href: "/certification" },
  { label: "CSR", href: "/csr" },
  { label: "Contact Us", href: "/contact" },
];

function Chevron() {
  return (
    <svg
      className="mnav__chev"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function MobileNav({ open, onClose, brand }) {
  const [openGroup, setOpenGroup] = useState(null);
  const [path, setPath] = useState("");
  const closeRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Current page (read from the real browser URL after mount).
  useEffect(() => {
    if (!open) return;
    const p = window.location.pathname.replace(/\/$/, "") || "/";
    setPath(p);
    const group = PRODUCTS.find((g) => g.children?.some(([, h]) => h === p));
    setOpenGroup(group ? group.label : null);
  }, [open]);

  // Scroll lock, Escape to close, focus the close button.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  const isActive = (href) => href === path;

  const renderLink = (item, extra = "") => (
    <Link
      key={item.href}
      href={item.href}
      onClick={onClose}
      className={`mnav__row ${extra} ${isActive(item.href) ? "is-active" : ""}`}
      aria-current={isActive(item.href) ? "page" : undefined}
    >
      {item.label}
    </Link>
  );

  if (!mounted) return null;

  // Rendered into <body> so no transformed / sticky / overflow ancestor in the
  // header can ever clip or mis-position the fixed drawer.
  const renderItem = (item) =>
    item.children ? (
      <div
        key={item.label}
        className={`mnav__group ${openGroup === item.label ? "is-open" : ""}`}
      >
        <button
          type="button"
          className="mnav__row mnav__toggle"
          aria-expanded={openGroup === item.label}
          onClick={() =>
            setOpenGroup(openGroup === item.label ? null : item.label)
          }
        >
          <span>{item.label}</span>
          <Chevron />
        </button>
        <div className="mnav__sub">
          <div className="mnav__sub-inner">
            {item.children.map(([label, href]) =>
              renderLink({ label, href }, "mnav__row--sub"),
            )}
          </div>
        </div>
      </div>
    ) : (
      renderLink(item)
    );

  return createPortal(
    <div
      className={`mnav ${open ? "is-open" : ""}`}
      aria-hidden={!open}
      id="mobileNav"
    >
      <div className="mnav__backdrop" onClick={onClose} />
      <aside
        className="mnav__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="mnav__head">
          <Link href="/" onClick={onClose} className="mnav__brand">
            {brand.logo && <img src={brand.logo} alt={`${brand.name} logo`} />}
            <span>{brand.shortName}</span>
          </Link>
          <button
            type="button"
            ref={closeRef}
            className="mnav__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
        </div>

        <nav className="mnav__body" data-lenis-prevent>
          {PRIMARY.map((item) => renderItem(item))}

          <p className="mnav__label">Products</p>
          {PRODUCTS.map((item) => renderItem(item))}

          <p className="mnav__label">Company</p>
          {COMPANY.map((i) => renderLink(i))}
        </nav>

        <div className="mnav__cta">
          <a href="tel:+919236992823" className="mnav__btn mnav__btn--solid">
            <i className="fa fa-phone" aria-hidden="true"></i> Call
          </a>
          <a
            href="https://wa.me/+919236992823"
            className="mnav__btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-whatsapp" aria-hidden="true"></i> WhatsApp
          </a>
          <a href="mailto:sales@raspoly.com" className="mnav__btn">
            <i className="fa fa-envelope-o" aria-hidden="true"></i> Email
          </a>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
