import { renderSectionOgImage, SECTION_OG_SIZE } from "@/utils/sectionOgImage";

/** Alt text for the generated image. */
export const alt = "Experience";
/** Image dimensions recommended for OpenGraph and Twitter cards. */
export const size = SECTION_OG_SIZE;
/** MIME type of the generated image. */
export const contentType = "image/png";

/** Share card of the experience list page. */
export default function Image() {
  return renderSectionOgImage("Experience", "Webacy, POAP, Quipu Market, Wolox, and the startups Ceibo, Dome and Ploti.");
}
