import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Dovon Prep — SAT, IELTS & Multilevel (CEFR) Preparation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0f766e 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "#38bdf8",
                color: "#0f172a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 28,
              }}
            >
              D
            </div>
            <span>Dovon Prep</span>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.28)",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            SAT • IELTS • Multilevel (CEFR)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            90+ Full Mocks (31 Free) &amp; Gemini AI
          </div>
          <div style={{ fontSize: 26, color: "#cbd5e1", lineHeight: 1.4 }}>
            4,400+ authentic practice questions, 2,700+ curated vocabulary words, Desmos Math,
            AI Writing/Speaking grading, Feynman AI &amp; Live Contests.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: 20, fontWeight: 600 }}>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              background: "rgba(56,189,248,0.18)",
              border: "1px solid rgba(56,189,248,0.45)",
            }}
          >
            30 Digital SAT Mocks
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              background: "rgba(52,211,153,0.18)",
              border: "1px solid rgba(52,211,153,0.45)",
            }}
          >
            30 IELTS Academic Mocks
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              background: "rgba(251,191,36,0.18)",
              border: "1px solid rgba(251,191,36,0.45)",
            }}
          >
            30 Multilevel CEFR Mocks
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
