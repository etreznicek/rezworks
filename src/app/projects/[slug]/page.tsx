import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import ProjectCard from "@/components/ProjectCard";
import Prose from "@/components/Prose";
import { getTrade } from "@/data/trades";
import { getProject, getProjects } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { getRelatedProjects } from "@/lib/related";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.images.length ? project.images : ["/og-image.png"],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, getProjects());
  const forHire = project.trades.some((t) => getTrade(t).forHire);
  const details = [
    { label: "Materials", items: project.materials },
    { label: "Techniques", items: project.techniques },
  ].filter((d) => d.items.length > 0);

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 py-2 font-medium text-forest hover:text-forest-light"
        >
          <ArrowLeft /> All projects
        </Link>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-cream-dark lg:sticky lg:top-28 lg:self-start">
            {project.images.length > 0 ? (
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="eager"
              />
            ) : (
              <PlaceholderImage trade={getTrade(project.trades[0])} />
            )}
          </div>

          <div>
            <h1 className="text-4xl font-bold sm:text-5xl">{project.title}</h1>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-warm-gray">
              <span>
                {project.status === "in-progress"
                  ? "In progress"
                  : formatDate(project.date)}
              </span>
              {project.trades.map((t) => (
                <Link
                  key={t}
                  href={`/works/${t}`}
                  className="font-medium text-forest underline underline-offset-4"
                >
                  {getTrade(t).name}
                </Link>
              ))}
            </p>
            <div className="mt-8">
              <Prose source={project.body} />
            </div>

            {details.length > 0 && (
              <dl className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {details.map((d) => (
                  <div key={d.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                    <dt className="font-semibold">{d.label}</dt>
                    <dd className="text-warm-gray">{d.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-10">
              {forHire ? (
                <ButtonLink href="/contact">
                  Want something like this? <ArrowRight />
                </ButtonLink>
              ) : (
                <ButtonLink href="/contact?tab=ask">
                  Ask how I made it <ArrowRight />
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream-dark/60">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <h2 className="mb-8 text-3xl font-bold">More like this</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
