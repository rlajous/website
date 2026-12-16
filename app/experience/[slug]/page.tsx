import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { jobs, startups, freelance } from "@/services/experience";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, ArrowLeft, Briefcase, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { blurDataURL, metaDescription } from "@/lib/utils";
import { DEFAULT_OG_IMAGE } from "@/constants/routes";
import JsonLd from "@/components/JsonLd";
import { getExperienceSchema } from "@/lib/schema";
import { DISPLAY_NAME } from "@/constants/profile";
import { responsibilityText } from "@/domains/Experience";
import ScreenshotGallery from "@/components/ScreenshotGallery";

/** Props for the experience detail page, receiving the slug from the dynamic route. */
interface ExperiencePageProps {
  params: Promise<{
    slug: string;
  }>;
}

const allExperiences = [...jobs, ...startups, ...freelance];

/**
 * Pre-renders all experience detail pages at build time from the combined jobs and startups data.
 *
 * @returns Array of slug params for static generation.
 */
export async function generateStaticParams() {
  return allExperiences.map((exp) => ({
    slug: exp.slug,
  }));
}

/**
 * Generates dynamic SEO metadata (title, description, keywords, OpenGraph) from experience data.
 *
 * @param props - Page props containing the route slug.
 * @returns Metadata object for the experience detail page.
 */
export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = allExperiences.find((exp) => exp.slug === slug);

  if (!experience) {
    return {
      title: "Experience Not Found",
    };
  }

  const summary = metaDescription(
    experience.summary ?? experience.responsibilities.map(responsibilityText).join(" ")
  );
  const ogImage = experience.ogImage ?? DEFAULT_OG_IMAGE;

  return {
    title: `${experience.position} at ${experience.company} | ${DISPLAY_NAME}`,
    description: summary,
    keywords: [
      ...experience.technologies,
      experience.company,
      experience.position,
      experience.type === "job"
        ? "employment"
        : experience.type === "freelance"
        ? "freelance"
        : "startup",
    ],
    alternates: {
      canonical: `/experience/${slug}`,
    },
    openGraph: {
      title: `${experience.position} at ${experience.company}`,
      description: summary,
      type: "profile",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
      title: `${experience.position} at ${experience.company}`,
      description: summary,
      creator: "@ro_lajous",
    },
  };
}

/**
 * Experience detail page rendering banner, position, company link, period,
 * location, responsibilities, achievements, and technology badges.
 *
 * Server component — statically generated at build time via {@link generateStaticParams}.
 *
 * @param props - Page props containing the route slug.
 */
export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params;
  const experience = allExperiences.find((exp) => exp.slug === slug);

  if (!experience) {
    notFound();
  }

  // Determine the correct tab based on type
  const tabParam =
    experience.type === "job"
      ? "jobs"
      : experience.type === "freelance"
      ? "freelance"
      : "startups";

  return (
    <div className="flex flex-col items-center gap-8 py-8 md:py-12 px-4 animate-fade-in-up">
      <JsonLd data={getExperienceSchema(experience)} />
      {/* Back Button */}
      <div className="w-full max-w-4xl">
        <Link
          href={`/experience?tab=${tabParam}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to experience</span>
        </Link>
      </div>

      {/* Banner */}
      {experience.banner && (
        <div className="w-full max-w-4xl">
          <Image
            width={1200}
            height={600}
            alt={`${experience.company} banner`}
            className="object-cover w-full rounded-lg"
            src={experience.banner}
            priority
            placeholder="blur"
            blurDataURL={blurDataURL}
            style={{
              aspectRatio: "2 / 1",
            }}
          />
        </div>
      )}

      {/* Experience Header */}
      <div className="w-full max-w-4xl">
        <div className="flex items-start gap-4 mb-4">
          {experience.companyLogo && (
            <div className="shrink-0">
              <Image
                src={experience.companyLogo}
                alt={`${experience.company} logo`}
                width={64}
                height={64}
                className="w-16 h-16 rounded-lg object-contain bg-background border border-border/60 p-1.5"
              />
            </div>
          )}
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl md:text-4xl font-bold">
                {experience.company}
              </h1>
              <Badge
                variant={
                  experience.type === "job"
                    ? "default"
                    : experience.type === "freelance"
                    ? "outline"
                    : "secondary"
                }
                className="text-sm"
              >
                {experience.type === "job"
                  ? "Job"
                  : experience.type === "freelance"
                  ? "Freelance"
                  : "Startup"}
              </Badge>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground">
              {experience.position}
            </p>

            {experience.companyUrl && (
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-link hover:underline inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm w-fit"
              >
                {experience.companyUrl.replace(/^https?:\/\//, "")}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {experience.roles && experience.roles.length > 1 && (
          <ol className="mt-2 mb-6 ml-1 border-l-2 border-border space-y-5 pl-6">
            {experience.roles.map((r, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
                <h2 className="text-xl md:text-2xl font-semibold leading-tight">
                  {r.position}
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {r.period}
                </p>
              </li>
            ))}
          </ol>
        )}

        <div className="flex flex-col md:flex-row gap-4 mb-6 text-muted-foreground">
          <div className="inline-flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{experience.period}</span>
          </div>
          {experience.location && (
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{experience.location}</span>
            </div>
          )}
        </div>

        {experience.demos && (
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold">Try the demos:</span>
            {experience.demos.map((demo) => (
              <a
                key={demo.url}
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-umami-event="Experience Demo Click"
                data-umami-event-label={demo.label}
              >
                {demo.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            ))}
            <p className="w-full text-sm text-muted-foreground">{experience.demosNote ?? "Demo data, fictional brands, no backend."}</p>
          </div>
        )}

        {experience.highlights && (
          <dl className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {experience.highlights.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end rounded-lg border border-border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{item.label}</dt>
                <dd className="text-2xl font-bold">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Responsibilities */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Responsibilities
          </h3>
          <ul className="list-disc list-inside space-y-2">
            {experience.responsibilities.map((responsibility, index) => (
              <li key={index} className="text-muted-foreground">
                {responsibilityText(responsibility)}
                {typeof responsibility !== "string" &&
                  responsibility.evidence.map((link) => {
                    const external = link.url.startsWith("http");
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                        className="ml-2 inline-flex items-center gap-0.5 text-xs font-medium text-link hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                        data-umami-event="Experience Evidence Click"
                        data-umami-event-label={link.label}
                      >
                        {link.label}
                        {external && <ExternalLink className="w-3 h-3" aria-hidden />}
                      </a>
                    );
                  })}
              </li>
            ))}
          </ul>
        </div>

        {/* Achievements */}
        {experience.achievements && experience.achievements.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Key Achievements</h3>
            <ul className="list-disc list-inside space-y-2">
              {experience.achievements.map((achievement, index) => (
                <li key={index} className="text-muted-foreground">
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        )}

        {experience.story?.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="text-xl font-semibold mb-3">{section.title}</h3>
            <div className="space-y-3">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.flows?.map((flow) => (
              <div key={flow.label} className="mt-4">
                <h4 className="mb-2 text-sm font-semibold">{flow.label}</h4>
                <ol className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
                  {flow.steps.map((step, i) => (
                    <li key={step} className="flex gap-3 rounded-lg border border-border bg-card p-3 text-sm">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        ))}

        {experience.screenshots && experience.screenshots.length > 0 && (
          <ScreenshotGallery groups={experience.screenshots} note={experience.screenshotsNote} />
        )}

        {/* Technologies */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Technologies & Skills</h3>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, index) => (
              <Badge key={index} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
