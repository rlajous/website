import { Metadata } from "next";
import Link from "next/link";
import { GitHubLink } from "@/components/social/GitHubLink";
import { LinkedInLink } from "@/components/social/LinkedInLink";
import { TwitterLink } from "@/components/social/TwitterLink";
import { Button } from "@/components/ui/button";
import { Download, Mail, Newspaper } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import AskLlms from "@/components/AskLlms";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Highlights from "@/components/home/Highlights";
import { ROUTES } from "@/constants/routes";
import { getPersonSchema } from "@/lib/schema";
import { DISPLAY_NAME } from "@/constants/profile";

/** Canonical URL metadata for the home page. */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

/**
 * Landing page: introduction, resume and contact buttons, figures, featured work and newsletter.
 *
 * Server component — renders static content with social link client components.
 */
export default function Home() {
  const githubUsername = "rlajous";
  const linkedInProfile = "rodrigo-lajous";
  const twitterUsername = "ro_lajous";
  const substackUrl = process.env.NEXT_PUBLIC_SUBSTACK_PUBLICATION_URL;

  return (
    <>
      <JsonLd data={getPersonSchema()} />
    <section
      className="flex-1 flex flex-col items-center px-4 pt-2 md:pt-10 pb-8 md:pb-12 text-center md:px-8"
      aria-label="Introduction"
    >
      <div className="max-w-3xl w-full">
        <h1 className="text-lg md:text-2xl lg:text-3xl font-bold animate-fade-in-up">
          Hi, I&apos;m {DISPLAY_NAME} 👋
        </h1>
        <p className="mt-2 md:mt-4 text-3xl md:text-5xl lg:text-6xl font-black leading-tight animate-fade-in-up [animation-delay:100ms]">
          <span className="sr-only">I am a </span>
          Product Engineer<br className="md:hidden" />
          <span className="md:ml-2">at Webacy</span>
        </p>
        <p className="mt-3 md:mt-6 text-sm sm:text-base md:text-xl max-w-2xl mx-auto leading-relaxed text-muted-foreground animate-fade-in-up [animation-delay:200ms]">
          I turn complex technical systems into products people actually use.
          At Webacy I own product across developer platforms, SDKs, and APIs,
          from the first customer conversation to what ships. I like ambiguous
          problems and taking them end to end.
        </p>

        <div className="grid grid-cols-2 sm:flex sm:justify-center gap-3 mt-4 md:mt-8">
          <Button asChild size="lg" className="px-3 sm:px-8" variant="default">
            <a href="/resume.pdf" download data-umami-event="Download Resume" data-umami-event-type="PDF" aria-label="Download Resume (PDF)">
              <Download className="mr-2 h-4 w-4 shrink-0" />
              Download Resume
            </a>
          </Button>
          <Button asChild size="lg" className="px-3 sm:px-8" variant="outline">
            <Link href={ROUTES.CONTACT} data-umami-event="Home Contact">
              <Mail className="mr-2 h-4 w-4 shrink-0" />
              Contact me
            </Link>
          </Button>
        </div>

        <div
          className="flex items-center justify-center space-x-8 md:space-x-12 mt-4 md:mt-6"
          aria-label="Social media links"
        >
          <GitHubLink
            username={githubUsername}
            showText={false}
            iconSize="lg"
          />
          <LinkedInLink
            profile={linkedInProfile}
            showText={false}
            iconSize="lg"
          />
          <TwitterLink
            username={twitterUsername}
            showText={false}
            iconSize="lg"
          />
        </div>

        <Highlights />
        <FeaturedProjects />
        <AskLlms />

        {substackUrl && (
          <Button asChild className="mt-6" variant="outline">
            <a href={substackUrl} target="_blank" rel="noopener noreferrer" data-umami-event="Subscribe Newsletter" aria-label="Subscribe to my newsletter on Substack">
              <Newspaper className="mr-2 h-4 w-4" />
              Subscribe
            </a>
          </Button>
        )}
      </div>
    </section>
    </>
  );
}
