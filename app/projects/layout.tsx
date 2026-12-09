import { Metadata } from "next";
import { DISPLAY_NAME } from "@/constants/profile";

/** Metadata for the projects section (title, description, canonical URL). */
export const metadata: Metadata = {
  title: `Projects | ${DISPLAY_NAME}`,
  description:
    `Projects by ${DISPLAY_NAME}: open source tools, hobby builds in web3 and AI, and early work including the Ploti driver app, brand dashboard and landing page.`,
  alternates: {
    canonical: "/projects",
  },
};

/**
 * Layout wrapper for the projects section providing section-level metadata.
 * Renders children without additional visual chrome.
 *
 * @param props.children - The projects page content.
 */
export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
