"use client";
import { useState } from "react";

// Long text: on phones it shows the first part with a "Read more" button.
// On larger screens everything is shown as before (the button is hidden by CSS).
export default function ReadMore({ children, className = "", height = 280 }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`${className} rm${open ? " is-open" : ""}`}
      style={{ "--rm-h": `${height}px` }}
    >
      <div className="rm__body">{children}</div>
      <button
        type="button"
        className="rm__btn"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
