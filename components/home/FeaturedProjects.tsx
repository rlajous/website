import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PROJECT_DETAIL, ROUTES } from "@/constants/routes";
import { hobby, opensource } from "@/services/projects";
import type { Project } from "@/domains/Project";
import { blurDataURL } from "@/lib/utils";

/** Projects shown on the home page; the first one gets the large card. */
const SLUGS = ["leyendas-pombero", "webacy-sdk", "cinema-ticketing-concept"];

/** Featured work on the home page: Leyendas with a link to play it, plus two smaller cards. */
export default function FeaturedProjects() {
  const [main, ...others] = SLUGS.map((slug) =>
    [...hobby, ...opensource].find((project) => project.slug === slug)
  ).filter((project): project is Project => Boolean(project));

  return (
    <section className="mt-10 text-left" aria-labelledby="featured-heading">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="featured-heading" className="text-xl font-bold">
          Things I&apos;ve built
        </h2>
        <Link href={ROUTES.PROJECTS} className="text-sm text-link hover:underline">
          All projects
        </Link>
      </div>

      <article className="mt-4 overflow-hidden rounded-lg border bg-card text-card-foreground">
        <a href={main.website} data-umami-event="Home Play Leyendas" aria-label={`Play ${main.name}`}>
          <Image
            src={`/assets${main.banner}`}
            alt={`${main.name}, a pixel-art adventure game`}
            width={800}
            height={400}
            sizes="(max-width: 768px) 100vw, 736px"
            placeholder="blur"
            blurDataURL={blurDataURL}
            className="aspect-[2/1] w-full object-cover"
          />
        </a>
        <div className="p-4">
          <h3 className="text-lg font-semibold">{main.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{main.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild size="sm">
              <a href={main.website} data-umami-event="Home Play Leyendas">
                Play the game
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={PROJECT_DETAIL(main.slug)}>How it was made</Link>
            </Button>
          </div>
        </div>
      </article>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {others.map((project) => (
          <Link
            key={project.slug}
            href={PROJECT_DETAIL(project.slug)}
            className="rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:border-primary"
          >
            <h3 className="font-semibold">{project.name}</h3>
            <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{project.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
