"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const PHONE = "+919236992823";

// Sticky Call / WhatsApp / Quote bar. Shown on phones only (see mobile.css).
export default function MobileCta() {
  const pathname = usePathname() || "/";
  const parts = pathname.split("/").filter(Boolean);
  // the first segment can be the internal brand segment, not a page
  if (parts[0] === "raspoly" || parts[0] === "interweave") parts.shift();
  const slug = parts.pop() || "";
  const topic = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const message = topic
    ? `Hello, I would like to enquire about ${topic}.`
    : "Hello, I would like to enquire about your products.";

  return (
    <nav className="mcta" aria-label="Quick contact">
      <a href={`tel:${PHONE}`} className="mcta__btn mcta__btn--call">
        <i className="fa fa-phone" aria-hidden="true"></i>
        <span>Call</span>
      </a>
      <a
        href={`https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(message)}`}
        className="mcta__btn mcta__btn--wa"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa fa-whatsapp" aria-hidden="true"></i>
        <span>WhatsApp</span>
      </a>
      <Link href="/contact" className="mcta__btn mcta__btn--quote">
        <i className="fa fa-envelope-o" aria-hidden="true"></i>
        <span>Get Quote</span>
      </Link>
    </nav>
  );
}
