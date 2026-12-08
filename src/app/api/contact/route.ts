import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const TOPICS = ["donation", "cause", "partnership", "volunteer", "other", ""];
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Anti-spam honeypot
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }

  const firstName = clean(body.firstName, 80);
  const lastName = clean(body.lastName, 80);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 40);
  const message = clean(body.message, 4000);
  const phone = clean(body.phone, 40);

  if (!firstName || !lastName || !message) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!TOPICS.includes(subject)) {
    return NextResponse.json({ error: "Invalid topic." }, { status: 400 });
  }

  // Save to Supabase
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const name = `${firstName} ${lastName}`.trim();

    // Create conversation
    const { data: conv, error: convErr } = await supabase
      .from("conversations")
      .insert({ email, name, subject: subject || null })
      .select("id")
      .single();

    if (convErr) {
      console.error("[contact] Supabase conversation error:", convErr);
    } else if (conv) {
      // Add first message
      const fullMessage = phone ? `${message}\n\nPhone: ${phone}` : message;
      const { error: msgErr } = await supabase
        .from("messages")
        .insert({ conversation_id: conv.id, content: fullMessage, sender: "client" });

      if (msgErr) console.error("[contact] Supabase message error:", msgErr);
    }
  }

  // Also send email notification (optional)
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (apiKey && to && from) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `[GlowGive] ${subject || "contact"} - ${firstName} ${lastName}`,
        html: `<p><strong>${escapeHtml(firstName)} ${escapeHtml(lastName)}</strong> (${escapeHtml(email)})</p>
               <p>Topic: ${escapeHtml(subject || "not specified")}</p>
               ${phone ? `<p>Phone: ${escapeHtml(phone)}</p>` : ""}
               <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
               <hr><p style="color:#888">View in admin: /admin</p>`,
      }),
    }).catch((e) => console.error("[contact] Email notification failed:", e));
  } else if (process.env.NODE_ENV !== "production") {
    console.log("[contact] (dev mode)", { firstName, lastName, email, phone, subject, message });
  }

  return NextResponse.json({ ok: true });
}
