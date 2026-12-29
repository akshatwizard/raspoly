import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Enquiry form -> email.
// Set these in Vercel (Project > Settings > Environment Variables):
//   Option A (Resend):  RESEND_API_KEY, CONTACT_FROM (a verified sender, e.g. "RAS Polytex <enquiry@raspoly.com>")
//   Option B (SMTP):    SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, (optional) CONTACT_FROM
//   Optional:           CONTACT_TO (defaults to sales@raspoly.com)
const DEFAULT_TO = "sales@raspoly.com";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden field: real visitors leave it empty, simple bots fill it in.
  if (data.website) return NextResponse.json({ ok: true });

  const name = String(data.name || "").trim().slice(0, 120);
  const email = String(data.email || "").trim().slice(0, 160);
  const message = String(data.message || "").trim().slice(0, 4000);
  const page = String(data.page || "").slice(0, 200);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name, a valid email and a message." },
      { status: 400 },
    );
  }

  const to = process.env.CONTACT_TO || DEFAULT_TO;
  const subject = `Website enquiry from ${name}`;
  const text = `Name: ${name}\nEmail: ${email}\nPage: ${page}\n\n${message}\n`;
  const html = `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Page:</b> ${esc(page)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`;

  try {
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || "RAS Polytex Website <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject,
          text,
          html,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
    } else if (process.env.SMTP_HOST) {
      const nodemailer = (await import("nodemailer")).default;
      const port = Number(process.env.SMTP_PORT || 465);
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transport.sendMail({
        from: process.env.CONTACT_FROM || process.env.SMTP_USER,
        to,
        replyTo: email,
        subject,
        text,
        html,
      });
    } else {
      console.error("Contact form: no RESEND_API_KEY or SMTP_HOST configured");
      return NextResponse.json(
        { ok: false, error: `The form is not available right now. Please email us at ${DEFAULT_TO}.` },
        { status: 503 },
      );
    }
  } catch (err) {
    console.error("Contact form send failed:", err?.message || err);
    return NextResponse.json(
      { ok: false, error: `We could not send your message. Please email us at ${DEFAULT_TO}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
