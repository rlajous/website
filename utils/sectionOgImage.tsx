import { ImageResponse } from "next/og";
import { DISPLAY_NAME } from "@/constants/profile";

/** Image dimensions recommended for OpenGraph and Twitter cards. */
export const SECTION_OG_SIZE = { width: 1200, height: 630 };

/**
 * Renders the share card of a section list page (same look as the site-wide card).
 *
 * @param title - Large headline of the card.
 * @param summary - One line shown under the headline.
 */
export function renderSectionOgImage(title: string, summary: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "linear-gradient(135deg, #1a1a1a 0%, #2a1f15 50%, #1f3a3a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{ fontSize: 28, color: "#f59e0b", letterSpacing: 4, textTransform: "uppercase", marginBottom: 24 }}
        >
          {DISPLAY_NAME}
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, marginBottom: 32 }}>
          {title}
        </div>
        <div style={{ fontSize: 34, color: "rgba(255, 255, 255, 0.75)", lineHeight: 1.35, maxWidth: 1000 }}>
          {summary}
        </div>
        <div
          style={{ position: "absolute", bottom: 80, right: 80, fontSize: 24, color: "rgba(255, 255, 255, 0.5)", letterSpacing: 2 }}
        >
          navarrolajous.com
        </div>
      </div>
    ),
    SECTION_OG_SIZE
  );
}
