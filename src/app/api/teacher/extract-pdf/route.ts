import { NextResponse } from "next/server";
// The worker entry must come first: it brings the canvas and worker files into the serverless bundle.
import { CanvasFactory } from "pdf-parse/worker";
import { PDFParse } from "pdf-parse";
import { getSessionContext } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { validateMagicBytes, verifySameOrigin } from "@/lib/security/validators";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_PDF_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    if (!verifySameOrigin(request)) {
      return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
    }

    const ctx = await getSessionContext();
    if (!ctx?.user || ctx.user.isAnonymous || !ctx.profile?.role) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
    if (ctx.profile.is_suspended || (ctx.profile.role !== "teacher" && ctx.profile.role !== "admin")) {
      return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
    }

    const rate = checkRateLimit(`extract-pdf:${ctx.user.id}`, 20, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Rate limit exceeded. Please wait before parsing more PDFs." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No PDF file provided" }, { status: 400 });
    }

    if (file.size === 0 || file.size > MAX_PDF_BYTES) {
      return NextResponse.json(
        { ok: false, error: "PDF file must be between 1 byte and 10 MB." },
        { status: 400 },
      );
    }

    const buffer = new Uint8Array(await file.arrayBuffer());
    if (!validateMagicBytes(buffer, "pdf")) {
      return NextResponse.json(
        { ok: false, error: "Invalid file signature. Only genuine PDF documents are accepted." },
        { status: 400 },
      );
    }

    const parser = new PDFParse({ data: buffer, CanvasFactory });
    try {
      const result = await parser.getText();
      return NextResponse.json({ ok: true, text: result.text ?? "" });
    } finally {
      await parser.destroy();
    }
  } catch (err) {
    console.error("[extract-pdf] Failed to parse PDF:", err);
    return NextResponse.json(
      { ok: false, error: "Could not read PDF text." },
      { status: 500 },
    );
  }
}
