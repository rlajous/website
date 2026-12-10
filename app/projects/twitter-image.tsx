import { renderSectionOgImage, SECTION_OG_SIZE } from "@/utils/sectionOgImage";

/** Alt text for the generated image. */
export const alt = "Projects";
/** Image dimensions recommended for OpenGraph and Twitter cards. */
export const size = SECTION_OG_SIZE;
/** MIME type of the generated image. */
export const contentType = "image/png";

/** Share card of the projects list page. */
export default function Image() {
  return renderSectionOgImage("Projects", "Open source tools, web3 and AI builds, and early startup work.");
}
