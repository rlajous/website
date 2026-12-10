import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { hobby, opensource, earlyWork } from "@/services/projects";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowLeft, ExternalLink, Package, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialBrands";
import Image from "next/image";
import { blurDataURL } from "@/lib/utils";
import Link from "next/link";
import { SITE_URL } from "@/constants/routes";
import JsonLd from "@/components/JsonLd";
import { getProjectSchema } from "@/lib/schema";
import { DISPLAY_NAME } from "@/constants/profile";
import ScreenshotGallery from "@/components/ScreenshotGallery";

/** Props for the project detail page, receiving the slug from the dynamic route. */
interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const allProjects = [...hobby, ...opensource, ...earlyWork];

/**
 * Pre-renders all project detail pages at build time from the combined hobby, opensource, and earlyWork data.
 *
 * @returns Array of slug params for static generation.
 */
export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

/**
 * Generates dynamic SEO metadata (title, description, keywords, OpenGraph) from project data.
 *
 * @param props - Page props containing the route slug.
 * @returns Metadata object for the project detail page.
 */
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  // Projects without a banner fall back to the generated per-project banner.
  const ogImage = project.banner
    ? `${SITE_URL}/assets${project.banner}`
    : `${SITE_URL}/api/project-banner/${slug}`;

  return {
    title: `${project.name} - ${project.company} | ${DISPLAY_NAME}`,
    description: project.detailedDescription || project.description,
    keywords: [...project.technologies, project.name, project.company, project.type],
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.name} - ${project.company}`,
      description: project.detailedDescription || project.description,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
      title: `${project.name} - ${project.company}`,
      description: project.detailedDescription || project.description,
      creator: "@ro_lajous",
    },
  };
}

/**
 * Project detail page rendering banner, description, features, challenges,
 * impact statement, screenshots, and technology badges.
 *
 * Server component — statically generated at build time via {@link generateStaticParams}.
 *
 * @param props - Page props containing the route slug.
 */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  /** Maps a project type key to its human-readable display label. */
  const getTypeLabel = (type: string) => {
    switch (type) {
      case "hobby":
        return "Hobby";
      case "opensource":
        return "Open Source";
      case "early-work":
        return "Early Work";
      default:
        return type;
    }
  };

  /** Maps a project type key to a Badge variant for visual differentiation. */
  const getTypeColor = (
    type: string
  ): "default" | "secondary" | "outline" | "destructive" => {
    switch (type) {
      case "hobby":
        return "secondary";
      case "opensource":
        return "outline";
      case "early-work":
        return "default";
      default:
        return "default";
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8 md:py-12 px-4 animate-fade-in-up">
      <JsonLd data={getProjectSchema(project)} />
      {/* Back Button */}
      <div className="w-full max-w-4xl">
        <Link
          href={`/projects?tab=${project.type}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to projects</span>
        </Link>
      </div>

      {/* Banner */}
      <div className="w-full max-w-4xl">
        <Image
          width={1200}
          height={600}
          alt={`${project.name} banner`}
          className="object-cover w-full rounded-lg"
          src={project.banner ? `/assets${project.banner}` : `/api/project-banner/${project.slug}`}
          priority
          placeholder="blur"
          blurDataURL={blurDataURL}
          style={{
            aspectRatio: "2 / 1",
          }}
        />
      </div>

      {/* Project Header */}
      <div className="w-full max-w-4xl">
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl md:text-4xl font-bold">{project.name}</h1>
            <Badge variant={getTypeColor(project.type)} className="text-sm">
              {getTypeLabel(project.type)}
            </Badge>
          </div>

          <h2 className="text-xl md:text-2xl text-link">
            {project.company}
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6 text-muted-foreground">
          <div className="inline-flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{project.period}</span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 mb-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              data-umami-event="Project GitHub Click"
              data-umami-event-project={project.name}
            >
              <GithubIcon className="w-5 h-5" />
              <span>View on GitHub</span>
            </a>
          )}
          {project.npm && (
            <a
              href={project.npm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-input bg-background text-foreground rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              data-umami-event="Project NPM Click"
              data-umami-event-project={project.name}
            >
              <Package className="w-5 h-5" />
              <span>View on npm</span>
            </a>
          )}
          {project.docs && (
            <a
              href={project.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-input bg-background text-foreground rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              data-umami-event="Project Docs Click"
              data-umami-event-project={project.name}
            >
              <BookOpen className="w-5 h-5" />
              <span>Read Docs</span>
            </a>
          )}
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-link text-link-foreground rounded-lg hover:bg-link/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              data-umami-event="Project Website Click"
              data-umami-event-project={project.name}
            >
              <ExternalLink className="w-5 h-5" />
              <span>Visit Website</span>
            </a>
          )}
          {project.educationSlug && (
            <Link
              href={`/education/${project.educationSlug}`}
              className="inline-flex items-center gap-2 px-4 py-2 border border-input bg-background text-foreground rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <BookOpen className="w-5 h-5" />
              <span>Part of my master&apos;s degree</span>
            </Link>
          )}
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3">About</h3>
          <p className="text-muted-foreground leading-relaxed">
            {project.detailedDescription || project.description}
          </p>
        </div>

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Key Features</h3>
            <ul className="list-disc list-inside space-y-2">
              {project.features.map((feature, index) => (
                <li key={index} className="text-muted-foreground">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Challenges */}
        {project.challenges && project.challenges.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Technical Challenges</h3>
            <ul className="list-disc list-inside space-y-2">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="text-muted-foreground">
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Impact */}
        {project.impact && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Impact & Results</h3>
            <p className="text-muted-foreground">{project.impact}</p>
          </div>
        )}

        {/* Technologies */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <Badge key={index} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {project.gallery && (
          <ScreenshotGallery groups={project.gallery} note={project.galleryNote} />
        )}

        {/* Screenshots */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-3">Screenshots</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.screenshots.map((screenshot, index) => (
                <Image
                  key={index}
                  width={600}
                  height={400}
                  alt={`${project.name} screenshot ${index + 1}`}
                  className="object-cover w-full rounded-lg"
                  src={`/assets${screenshot}`}
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  style={{
                    aspectRatio: "3 / 2",
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
