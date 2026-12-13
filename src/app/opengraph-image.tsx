import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Gray Heating and Air LLC — HVAC services in New Albany, MS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const markSrc = `data:image/png;base64,${await readFile(
  join(process.cwd(), "public/brand/gray-mark.png"),
  "base64",
)}`;
const photoSrc = `data:image/jpeg;base64,${await readFile(
  join(process.cwd(), "public/images/hero-condenser.jpg"),
  "base64",
)}`;

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0b0d10" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={photoSrc}
          width={780}
          height={630}
          style={{ position: "absolute", right: 0, top: 0, objectFit: "cover", opacity: 0.55 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(90deg, #0b0d10 42%, rgba(11,13,16,0.6) 70%, rgba(11,13,16,0.2))",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            width: "100%",
            height: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={markSrc} height={96} width={84} />
            <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#ffffff" }}>
              GRAY HEATING &amp; AIR LLC
            </div>
          </div>
          <div
            style={{
              display: "flex",
              width: 96,
              height: 6,
              marginTop: 48,
              borderRadius: 6,
              background: "linear-gradient(90deg, #36c8d3, #3a86ec 55%, #d8323f 55%)",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              color: "#ffffff",
              letterSpacing: -2,
            }}
          >
            <span>Reliable Heating &amp; Cooling.</span>
            <span style={{ color: "#c4c8cf" }}>Comfort You Can Count On.</span>
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 30, color: "#c4c8cf", gap: 24 }}>
            <span>New Albany, MS</span>
            <span style={{ color: "#555c66" }}>|</span>
            <span style={{ color: "#ffffff" }}>(662) 317-9930</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
