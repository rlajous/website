/**
 * Full legal name used in metadata, Schema.org data and generated text files.
 */
export const FULL_NAME = "Rodrigo Manuel Navarro Lajous";

/**
 * Name shown in titles, headings and previews. "Lajous" is the identifier Rodrigo
 * wants to be known by ("Rodrigo Navarro" is a very common name and hard to rank
 * for); the full name stays in Schema.org `name` and formal contexts.
 */
export const DISPLAY_NAME = "Rodrigo Lajous";

/**
 * Public headline shared by the site title, OpenGraph image, Person schema and llms.txt.
 * Kept in one place so the positioning doesn't drift between surfaces (and off-site
 * profiles on X, LinkedIn and GitHub, which are updated by hand to match).
 * Matches the official Webacy title (Product Engineer since April 2026).
 */
export const HEADLINE = "Product Engineer at Webacy";

/** Bare job title for Schema.org `jobTitle`; the employer lives in `worksFor`. */
export const JOB_TITLE = "Product Engineer";

/**
 * One-line summary of what the headline role covers, appended to the headline in
 * descriptions and summaries.
 */
export const HEADLINE_SUMMARY =
  "building developer platforms, SDKs, and multi-chain infrastructure across Engineering, Product, and Customers.";

/**
 * Direct email shown on the contact and privacy pages. Set `NEXT_PUBLIC_CONTACT_EMAIL` to
 * publish one; without it the pages only offer the form.
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

/** Figures shown on the home page, taken from `public/resume.pdf`. Update both together. */
export const HIGHLIGHTS = [
  { value: "7+", label: "years taking products to production" },
  { value: "~4M", label: "billable API calls a week at Webacy" },
  { value: "50+", label: "organizations served at Webacy" },
  { value: "13", label: "chains covered by Webacy risk scoring" },
];

/** Public X (formerly Twitter) profile. */
export const X_URL = "https://x.com/ro_lajous";

/** Public LinkedIn profile. */
export const LINKEDIN_URL = "https://www.linkedin.com/in/rodrigo-lajous";

/** Public GitHub profile. */
export const GITHUB_URL = "https://github.com/rlajous";
