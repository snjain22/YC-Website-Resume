import { NextResponse } from "next/server";

export const runtime = "nodejs";

/*
 * POST /api/contact
 * Sambhav's messages are delivered by Resend (https://resend.com) when RESEND_API_KEY is set in Vercel.
 *   RESEND_API_KEY      required to send (secret, set in Vercel → Settings → Environment Variables)
 *   CONTACT_TO_SAMBHAV  inbox to deliver to (default sambhavjain1404@gmail.com)
 *   CONTACT_FROM        sender; default "Portfolio contact <onboarding@resend.dev>", which Resend only
 *                       delivers to the Resend account's own email until a domain is verified there
 * Ayush's form keeps its old behaviour (logged only) unless CONTACT_TO_AYUSH is set.
 */

type ContactPayload = {
  to?: "ayush" | "sambhav";
  name?: string;
  email?: string;
  message?: string;
  page?: string;
  website?: string; // honeypot: real visitors never see or fill it
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// best-effort flood guard (per server instance): 5 messages per 10 minutes per IP
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(),
    win = 10 * 60 * 1000;
  const arr = (hits.get(ip) || []).filter((t) => now - t < win);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 5;
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const to = body.to;
  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();
  const page = (body.page || "").slice(0, 200);

  if (!to || (to !== "ayush" && to !== "sambhav")) {
    return NextResponse.json({ error: "Missing or invalid recipient" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // bot: pretend it worked
  if (!name || name.length > 200) {
    return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please add a valid email so I can reply." }, { status: 400 });
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ error: "Please write a message (up to 5,000 characters)." }, { status: 400 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const inbox = to === "sambhav" ? process.env.CONTACT_TO_SAMBHAV || "sambhavjain1404@gmail.com" : process.env.CONTACT_TO_AYUSH;
  if (!inbox) {
    console.log("[contact] new message (no inbox configured)", { to, name, email, messageLength: message.length });
    return NextResponse.json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Email isn't set up yet.", fallback: true }, { status: 503 });
  }

  const subject = `Portfolio message from ${name}`.slice(0, 150);
  const text = `${message}\n\n— ${name} <${email}>${page ? `\nSent from ${page}` : ""}`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5">
<p style="white-space:pre-wrap">${esc(message)}</p>
<hr style="border:0;border-top:1px solid #ddd">
<p style="color:#555">From <b>${esc(name)}</b> &lt;<a href="mailto:${esc(email)}">${esc(email)}</a>&gt;${page ? `<br>Sent from ${esc(page)}` : ""}<br>Reply to this email to answer them directly.</p></div>`;

  try {
    const r = await fetch(`${process.env.RESEND_API_BASE || "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio contact <onboarding@resend.dev>",
        to: [inbox],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
    if (!r.ok) {
      console.error("[contact] resend error", r.status, (await r.text()).slice(0, 500));
      return NextResponse.json({ error: "Couldn't send right now.", fallback: true }, { status: 502 });
    }
  } catch (e) {
    console.error("[contact] resend request failed", e);
    return NextResponse.json({ error: "Couldn't send right now.", fallback: true }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
