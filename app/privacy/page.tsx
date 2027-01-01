import { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, DISPLAY_NAME } from "@/constants/profile";
import { ROUTES } from "@/constants/routes";

/** Metadata for the privacy page (title, description, canonical URL). */
export const metadata: Metadata = {
  title: `Privacy | ${DISPLAY_NAME}`,
  description: "What this site measures, what it stores in your browser and what happens to a contact message.",
  alternates: {
    canonical: "/privacy",
  },
};

/** Plain-language account of analytics, browser storage and the contact form. */
export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-2xl space-y-6 px-4 py-8 md:py-12 text-sm leading-relaxed">
      <h1 className="text-3xl font-bold">Privacy</h1>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Before you choose, or if you reject</h2>
        <p>
          PostHog counts pages viewed, clicks and loading times. It sets no cookies, stores no
          identifier in your browser and records no session. To tell visitors apart, PostHog&apos;s
          servers turn your IP address, browser, the site and the date into an anonymous code that
          changes every day. If you press Reject, your browser keeps that choice so you are not
          asked again.
        </p>
        <p>Umami also counts visits and clicks, without cookies.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">If you accept</h2>
        <p>
          PostHog stores cookies and local storage so it can recognise you on later visits and on
          the subdomains of this site, and it records your session: what you see, where you move
          and what you click. Text typed into form fields is masked. To be asked again, clear this
          site&apos;s data in your browser.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Games and demos on subdomains</h2>
        <p>
          They are separate apps and may measure use their own way. El julepe de Seven y Frontera, for example,
          sends anonymous game events to PostHog with a random ID kept in your browser, whatever you
          choose here. It sets no cookies and records no session.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Contact form</h2>
        <p>
          Your name, email and message are sent to me by email through Resend and are not sent to
          the analytics tools. To limit spam, your IP address is kept in the server&apos;s memory only.
          After ten minutes it is dropped when the next message arrives, or when the server restarts. The site is hosted on Vercel, which keeps standard server logs.
        </p>
      </section>

      <p>
        Questions? Use the{" "}
        <Link href={ROUTES.CONTACT} className="text-link underline underline-offset-4">
          contact form
        </Link>
        {CONTACT_EMAIL ? (
          <>
            {" "}or write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-link underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </>
        ) : null}
        .
      </p>
    </article>
  );
}
