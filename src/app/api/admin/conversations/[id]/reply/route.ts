import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

function checkAuth(req: Request) {
  const auth = req.headers.get("authorization");
  const password = process.env.ADMIN_PASSWORD;
  if (!password || auth !== `Bearer ${password}`) {
    return false;
  }
  return true;
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const content = typeof body.content === "string" ? body.content.trim() : "";
  if (!content) {
    return NextResponse.json({ error: "Message cannot be empty" }, { status: 400 });
  }

  // Get conversation to find recipient email
  const { data: conv, error: convErr } = await supabase
    .from("conversations")
    .select("email, name, subject")
    .eq("id", id)
    .single();

  if (convErr || !conv) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  // Save message to database
  const { error: msgErr } = await supabase
    .from("messages")
    .insert({ conversation_id: id, content, sender: "admin" });

  if (msgErr) {
    console.error("[admin] Save reply error:", msgErr);
    return NextResponse.json({ error: "Failed to save message" }, { status: 500 });
  }

  // Send email via Resend
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (apiKey && from) {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: conv.email,
        subject: `Re: ${conv.subject || "Your message to GlowGive"}`,
        html: `
          <p>Hi ${conv.name.split(" ")[0]},</p>
          <div style="white-space:pre-wrap">${content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
          <hr style="margin:24px 0;border:none;border-top:1px solid #eee">
          <p style="color:#888;font-size:13px">
            GlowGive Team<br>
            <a href="https://www.glowgivehelp.org">glowgivehelp.org</a>
          </p>
        `,
      }),
    });

    if (!emailRes.ok) {
      console.error("[admin] Send email failed:", emailRes.status);
      // Message saved but email failed - don't return error
    }
  }

  return NextResponse.json({ ok: true });
}
