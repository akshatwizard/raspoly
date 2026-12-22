"use client";
import { useEffect, useState } from "react";

// Certificate thumbnail. On phones, tapping opens it full screen (pinch to zoom).
// On larger screens it behaves like a plain image.
export default function CertImg({ src, alt }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const handle = () => {
    if (window.matchMedia("(max-width: 767.98px)").matches) setOpen(true);
  };

  return (
    <>
      <img
        src={src}
        alt={alt}
        className="rounded cert-thumb"
        loading="lazy"
        decoding="async"
        onClick={handle}
      />
      {open && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="cert-lightbox__close"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            &times;
          </button>
          <div className="cert-lightbox__scroll" onClick={(e) => e.stopPropagation()}>
            <img src={src} alt={alt} />
          </div>
          <p className="cert-lightbox__cap">{alt}</p>
        </div>
      )}
    </>
  );
}
