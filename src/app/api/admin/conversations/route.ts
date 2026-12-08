import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

function checkAuth(req: Request) {
  const auth = req.headers.get("authorization");
  const password = process.env.ADMIN_PASSWORD;

  // Debug temporaire
  console.log("[admin] ADMIN_PASSWORD defined:", !!password);
  console.log("[admin] Auth header:", auth ? "present" : "missing");

  if (!password) {
    console.log("[admin] ERROR: ADMIN_PASSWORD not set in environment");
    return false;
  }
  if (auth !== `Bearer ${password}`) {
    console.log("[admin] ERROR: Password mismatch");
    return false;
  }
  return true;
}

export async function GET(req: Request) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return NextResponse.json({ error: "ADMIN_PASSWORD not configured on server" }, { status: 500 });
  }
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data, error } = await supabase
    .from("conversations")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("[admin] Fetch conversations error:", error);
    return NextResponse.json({ error: "Failed to fetch conversations" }, { status: 500 });
  }

  return NextResponse.json(data);
}
