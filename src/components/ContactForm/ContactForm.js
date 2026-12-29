"use client";
import React, { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          message: fd.get("message"),
          website: fd.get("website"),
          page: window.location.pathname,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        form.reset();
        setState({ status: "ok", msg: "Thank you. Your message has been sent. We will get back to you soon." });
      } else {
        setState({ status: "error", msg: json.error || "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", msg: "Network error. Please try again or email sales@raspoly.com." });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false}>
      <label className="mt-3" htmlFor="name">Name</label>
      <input className="form-control" type="text" name="name" autoComplete="name" placeholder="Name" id="name" required maxLength={120} />

      <label className="mt-3" htmlFor="email">Email</label>
      <input className="form-control" type="email" name="email" autoComplete="email" inputMode="email" placeholder="Email" id="email" required maxLength={160} />

      <label className="mt-3" htmlFor="message">Message</label>
      <textarea className="form-control" placeholder="Message" name="message" id="message" required maxLength={4000}></textarea>

      {/* spam trap: hidden from people */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label htmlFor="website">Leave this field empty</label>
        <input type="text" name="website" id="website" tabIndex={-1} autoComplete="off" />
      </div>

      <input
        className="form-control mt-3 bg-dark text-white"
        type="submit"
        value={state.status === "sending" ? "Sending..." : "Send Message"}
        disabled={state.status === "sending"}
      />
      <p
        role="status"
        aria-live="polite"
        className="mt-3 mb-0"
        style={{ color: state.status === "error" ? "#b3261e" : "#1f7a3d", fontWeight: 500 }}
      >
        {state.msg}
      </p>
    </form>
  );
}
