import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F213B",
          borderRadius: "8px",
          border: "1px solid #B89352",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="8.5" fill="none" stroke="#F6F2EA" strokeWidth="2.2" />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            transform="rotate(-24 16 16)"
            fill="none"
            stroke="#B89352"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="16" r="2.2" fill="#B89352" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
