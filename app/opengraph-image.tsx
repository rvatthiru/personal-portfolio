import { ImageResponse } from "next/og";
import { profile } from "@/data/story";

export const alt = `${profile.name}, ${profile.role} at ${profile.company}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#F7F4EE",
          color: "#1F1B16",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#5E554A" }}>
          {`${profile.company} · ${profile.location}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1.04, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 20, fontSize: 40, color: "#5E554A" }}>
            {`${profile.role} · ${profile.focus}`}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ width: 16, height: 16, borderRadius: 4, background: "#0E6B5C" }} />
          Revenue reporting, attribution and customer analytics
        </div>
      </div>
    ),
    size
  );
}
