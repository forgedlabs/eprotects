import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OG image generated from the real eProtects logo mark, since no
 * pre-rendered og-image asset was supplied.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#14304d",
          padding: "0 90px",
        }}
      >
        <svg
          width="140"
          height="155"
          viewBox="0 0 290 320"
          xmlns="http://www.w3.org/2000/svg"
          style={{ flexShrink: 0 }}
        >
          <polygon
            fill="#3d5a7a"
            points="119.09 188.44 100.93 112.55 18.54 180.94 38.92 266.13 38.75 266.3 200.88 315.07 280.02 237.78 119.09 188.44"
          />
          <polygon
            fill="#c0a54e"
            points="241.27 48.77 79.13 0 0 77.29 160.5 124.85 179.09 202.52 261.48 134.13 241.09 48.93 241.27 48.77"
          />
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginLeft: 56,
          }}
        >
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#c0a54e",
              marginTop: 16,
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
