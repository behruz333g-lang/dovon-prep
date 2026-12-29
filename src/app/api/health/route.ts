import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let supabaseConnected = false;
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("mock_exams").select("id").limit(1);
    supabaseConnected = !error;
  } catch {
    supabaseConnected = false;
  }

  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      supabase_connected: supabaseConnected,
      ai_configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    },
    { status: 200 },
  );
}
