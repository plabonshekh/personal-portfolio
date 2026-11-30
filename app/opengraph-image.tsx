import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/personalInfo";

export const alt = `${personalInfo.name}, Head of Product & Growth`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "I build digital products that operate at scale.";

// Fonts are fetched from Google Fonts at build time. If a fetch fails the
// image still renders with the default sans, so the build never breaks.
async function loadFont(family: string, weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [inter, playfair] = await Promise.all([
    loadFont("Inter", 500),
    loadFont("Playfair+Display", 900),
  ]);
  const fonts = [
    ...(inter ? [{ name: "Inter", data: inter, weight: 500 as const, style: "normal" as const }] : []),
    ...(playfair ? [{ name: "Playfair", data: playfair, weight: 900 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          fontFamily: inter ? "Inter" : undefined,
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#d4d4d4" }}>
          {personalInfo.name}
        </div>
        <div
          style={{
            fontFamily: playfair ? "Playfair" : undefined,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: -1,
            maxWidth: 980,
          }}
        >
          {HEADLINE}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3a3", borderTop: "1px solid #404040", paddingTop: 28 }}>
          Head of Product &amp; Growth · Dhaka · Open to remote and global roles
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length ? fonts : undefined,
    }
  );
}
