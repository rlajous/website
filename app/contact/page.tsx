import { Metadata } from "next";
import { ContactForm } from "./components/ContactForm";
import { LinkedInLink } from "@/components/social/LinkedInLink";
import { GitHubLink } from "@/components/social/GitHubLink";
import { EmailLink } from "@/components/social/EmailLink";
import { CONTACT_EMAIL, DISPLAY_NAME } from "@/constants/profile";

/** Metadata for the contact page (title, description, canonical URL). */
export const metadata: Metadata = {
  title: `Contact | ${DISPLAY_NAME}`,
  description:
    `Get in touch with ${DISPLAY_NAME} for project inquiries and collaborations.`,
  alternates: {
    canonical: "/contact",
  },
};

/**
 * Contact page rendering the {@link ContactForm} and social links (LinkedIn, GitHub).
 * Server component — the form itself is a client component.
 */
export default function ContactPage() {
  const linkedInProfile = "rodrigo-lajous";
  const githubUsername = "rlajous";

  return (
    <div className="flex flex-col items-center justify-center row-span-8 lg:row-span-11 w-full px-4 py-4 lg:py-6">
      <div className="w-full max-w-2xl p-6 space-y-6 bg-card rounded-lg shadow-lg animate-fade-in-up">
        <h1 className="text-3xl font-bold text-center text-foreground">
          Contact Me
        </h1>
        <div className="mx-auto h-0.5 w-12 rounded-full bg-primary" />
        <p className="text-base text-center text-muted-foreground">
          Have a project you&apos;d like to discuss? Feel free to reach out.
        </p>

        <ContactForm />

        {CONTACT_EMAIL ? (
          <div className="flex justify-center">
            <EmailLink email={CONTACT_EMAIL} />
          </div>
        ) : null}

        <div className="flex items-center justify-center gap-6">
          <LinkedInLink profile={linkedInProfile} showText={true} />
          <GitHubLink username={githubUsername} showText={true} />
        </div>
      </div>
    </div>
  );
}
