"use client";
import Link from "next/link";

const EMAIL = "sales@raspoly.com";

// Sticky Email / Quote bar. Shown on phones only (see mobile.css).
export default function MobileCta() {
  return (
    <nav className="mcta" aria-label="Quick contact">
      <a href={`mailto:${EMAIL}`} className="mcta__btn mcta__btn--call">
        <i className="fa fa-envelope-o" aria-hidden="true"></i>
        <span>Email</span>
      </a>
      <Link href="/contact" className="mcta__btn mcta__btn--quote">
        <i className="fa fa-paper-plane-o" aria-hidden="true"></i>
        <span>Get Quote</span>
      </Link>
    </nav>
  );
}
