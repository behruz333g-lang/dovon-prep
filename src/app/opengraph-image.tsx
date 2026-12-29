import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Orbis — SAT, IELTS & Multilevel (CEFR) Prep";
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
          padding: "24px",
          background: "#0F213B",
          color: "#F6F2EA",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer Gold Frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            padding: "8px",
            border: "2px solid #B89352",
            borderRadius: "20px",
          }}
        >
          {/* Inner Hairline Gold Frame */}
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "44px 52px",
              border: "1px solid rgba(184, 147, 82, 0.45)",
              borderRadius: "14px",
              background:
                "radial-gradient(circle at 85% 20%, rgba(184, 147, 82, 0.16), transparent 55%), #0F213B",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                {/* Orbital Emblem */}
                <svg width="56" height="56" viewBox="0 0 48 48">
                  <circle cx="24" cy="24" r="13" fill="none" stroke="#F6F2EA" strokeWidth="2.2" />
                  <ellipse
                    cx="24"
                    cy="24"
                    rx="20"
                    ry="7.5"
                    transform="rotate(-24 24 24)"
                    fill="none"
                    stroke="#B89352"
                    strokeWidth="2"
                  />
                  <circle cx="24" cy="24" r="3.5" fill="#B89352" />
                  <circle cx="38" cy="14" r="2.4" fill="#DFC99B" />
                </svg>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      fontSize: 38,
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      color: "#F6F2EA",
                    }}
                  >
                    ORBIS
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontFamily: "system-ui, sans-serif",
                      letterSpacing: "0.16em",
                      color: "#DFC99B",
                    }}
                  >
                    ACADEMY &amp; EXAM PLATFORM
                  </span>
                </div>
              </div>

              <div
                style={{
                  padding: "10px 22px",
                  borderRadius: 999,
                  background: "rgba(184, 147, 82, 0.14)",
                  border: "1px solid rgba(184, 147, 82, 0.55)",
                  color: "#DFC99B",
                  fontSize: 18,
                  fontFamily: "system-ui, sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                }}
              >
                SAT • IELTS • MULTILEVEL (CEFR)
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 700,
                  lineHeight: 1.12,
                  color: "#F6F2EA",
                }}
              >
                90+ Full Mocks &amp; AI Studio
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: "#DFC99B",
                  fontFamily: "system-ui, sans-serif",
                  lineHeight: 1.4,
                }}
              >
                4,400+ authentic questions, 2,700+ curated vocabulary words, Desmos Math,
                AI Writing &amp; Speaking grading, Feynman AI &amp; Live Contests.
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "16px",
                fontSize: 18,
                fontFamily: "system-ui, sans-serif",
                fontWeight: 600,
                color: "#F6F2EA",
              }}
            >
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 10,
                  background: "rgba(184, 147, 82, 0.12)",
                  border: "1px solid rgba(184, 147, 82, 0.45)",
                }}
              >
                30 Digital SAT Mocks
              </div>
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 10,
                  background: "rgba(184, 147, 82, 0.12)",
                  border: "1px solid rgba(184, 147, 82, 0.45)",
                }}
              >
                30 IELTS Academic Mocks
              </div>
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 10,
                  background: "rgba(184, 147, 82, 0.12)",
                  border: "1px solid rgba(184, 147, 82, 0.45)",
                }}
              >
                30 Multilevel CEFR Mocks
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
