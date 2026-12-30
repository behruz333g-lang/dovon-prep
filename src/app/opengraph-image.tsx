import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Orbis — Digital SAT & IELTS Academic Prep";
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
          padding: "28px",
          background: "#0B1B34",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 56px",
            border: "1px solid #1C3357",
            borderTop: "3px solid #8F7448",
            borderRadius: "10px",
            background: "#0B1B34",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <svg width="52" height="52" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="12" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
                <ellipse
                  cx="20"
                  cy="20"
                  rx="17"
                  ry="6.2"
                  transform="rotate(-24 20 20)"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.6"
                />
                <circle cx="20" cy="20" r="2.5" fill="#8F7448" />
              </svg>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: 36,
                    fontWeight: 600,
                    fontFamily: "Georgia, serif",
                    letterSpacing: "0.16em",
                    color: "#FFFFFF",
                  }}
                >
                  ORBIS
                </span>
                <span
                  style={{
                    fontSize: 12,
                    letterSpacing: "0.16em",
                    color: "#CBD5E1",
                  }}
                >
                  INSTITUTIONAL EXAM PLATFORM
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "8px 18px",
                borderRadius: 6,
                border: "1px solid #8F7448",
                color: "#E2E8F0",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              SAT · IELTS ACADEMIC
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "960px" }}>
            <div
              style={{
                fontSize: 54,
                fontWeight: 600,
                fontFamily: "Georgia, serif",
                lineHeight: 1.12,
                color: "#FFFFFF",
              }}
            >
              61 Full Mocks &amp; Assessment Studio
            </div>
            <div
              style={{
                fontSize: 22,
                color: "#CBD5E1",
                lineHeight: 1.45,
              }}
            >
              3,400+ verified questions, 1,990+ curated vocabulary entries, Desmos Math,
              AI Writing &amp; Speaking evaluation, Feynman AI, and live timed contests.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "16px",
              fontSize: 16,
              fontWeight: 600,
              color: "#FFFFFF",
            }}
          >
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 8,
                background: "#13294B",
                border: "1px solid #1C3357",
              }}
            >
              31 Digital SAT Mocks
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 8,
                background: "#13294B",
                border: "1px solid #1C3357",
              }}
            >
              30 IELTS Academic Mocks
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 8,
                background: "#13294B",
                border: "1px solid #1C3357",
              }}
            >
              Digital Classroom &amp; Analytics
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
