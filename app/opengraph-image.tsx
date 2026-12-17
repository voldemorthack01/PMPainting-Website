import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/business";

export const alt = "PM Painting — Licensed Painters & Decorators Sydney to Central Coast";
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
          backgroundColor: "#0a192f",
          padding: "64px",
          borderBottom: "14px solid #d4af37",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "12px",
                backgroundColor: "#d4af37",
                color: "#0a192f",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "24px",
              }}
            >
              PM
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#d4af37",
                  letterSpacing: "2px",
                }}
              >
                PM PAINTING
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#cbd5e1",
                  letterSpacing: "4px",
                }}
              >
                PAINT. MAINTAIN.
              </span>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "rgba(212,175,55,0.16)",
              border: "2px solid #d4af37",
              color: "#f7ecc5",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {BUSINESS.phoneDisplay}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#ffffff",
            }}
          >
            <span>Sydney &amp; Central Coast&apos;s</span>
            <span style={{ color: "#d4af37" }}>Gold Star Painters.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              color: "#dbe4f0",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Residential - Commercial &amp; Strata - Roof &amp; Deck Coatings - Free On-Site Quotes
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            fontSize: "20px",
            color: "#e6f1ff",
          }}
        >
          <span>NSW Licensed</span>
          <span>$20M Insured</span>
          <span>Dulux &amp; Taubmans Pro</span>
          <span>10+ Years Experience</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
