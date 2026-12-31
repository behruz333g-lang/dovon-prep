import { NextResponse } from "next/server";
import { getAiStatus } from "@/lib/ai/gemini";
import { getSupabasePublicEnv } from "@/lib/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let supabaseConnected = false;
  try {
    const { url, anonKey } = getSupabasePublicEnv();
    const res = await fetch(`${url.replace(/\/+$/, "")}/auth/v1/health`, {
      headers: { apikey: anonKey },
      cache: "no-store",
    });
    supabaseConnected = res.ok;
  } catch {
    supabaseConnected = false;
  }

  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      supabase_connected: supabaseConnected,
      ...getAiStatus(),
    },
    { status: 200 },
  );
}
