import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "../data/site";

export const alt = `${site.brand} — Web Development, SEO & Automation in Bhubaneswar`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = await readFile(join(process.cwd(), "public/brand/rbds-wordmark-light.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#0B1120 0%,#0F1E44 62%,#2563EB 140%)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <img src={src} width={170} height={48} alt="" />
          <div style={{ width: 2, height: 40, background: "rgba(255,255,255,.25)" }} />
          <div style={{ fontSize: 30, fontWeight: 700 }}>RB Digital Studio</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.08, maxWidth: 1000 }}>Digital solutions built for growing businesses.</div>
          <div style={{ fontSize: 26, marginTop: 22, color: "#38BDF8", letterSpacing: 4, fontWeight: 700 }}>TECHNOLOGY. CREATIVITY. INNOVATION.</div>
        </div>
        <div style={{ fontSize: 26, color: "#B9C6E4" }}>Web Development · SEO · Automation — Bhubaneswar, Odisha</div>
      </div>
    ),
    size
  );
}
