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
          background: "#0B1B34",
          borderRadius: "6px",
          border: "1px solid #8F7448",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="8.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            transform="rotate(-24 16 16)"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.6"
          />
          <circle cx="16" cy="16" r="2" fill="#8F7448" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
