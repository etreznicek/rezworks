import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import ProjectCard from "@/components/ProjectCard";
import TradeIcon from "@/components/TradeIcon";
import { getTrade, isTradeSlug, tradeSlugs } from "@/data/trades";
import { getPosts, getProjects } from "@/lib/content";
import { formatDate } from "@/lib/format";

type Props = { params: Promise<{ trade: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tradeSlugs.map((trade) => ({ trade }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { trade: slug } = await params;
  if (!isTradeSlug(slug)) return {};
  const trade = getTrade(slug);
  return {
    title: trade.name,
    description: trade.blurb,
    alternates: { canonical: `/works/${slug}` },
  };
}

export default async function TradePage({ params }: Props) {
  const { trade: slug } = await params;
  if (!isTradeSlug(slug)) notFound();

  const trade = getTrade(slug);
  const projects = getProjects().filter((p) => p.trades.includes(slug));
  const posts = getPosts().filter((p) => p.tags.includes(slug));

  return (
    <>
      <section className="bg-charcoal text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:px-8">
          <div>
            <TradeIcon trade={trade} />
            <h1 className="mt-6 text-4xl font-bold sm:text-5xl">{trade.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              {trade.blurb}
            </p>
            <div className="mt-8">
              {trade.forHire ? (
                <ButtonLink href="/contact" variant="amber">
                  Request a quote
                </ButtonLink>
              ) : (
                <ButtonLink href="/contact?tab=ask" variant="outlineLight">
                  Ask me about it
                </ButtonLink>
              )}
            </div>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {trade.highlights.map((h) => (
              <li key={h} className="py-3 text-white/90">
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold">Projects</h2>
        {projects.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        ) : (
          <p className="text-lg text-warm-gray">
            Nothing posted here yet. The work exists, the photos don&apos;t.{" "}
            <Link
              href="/projects"
              className="font-medium text-forest underline underline-offset-4"
            >
              See everything else
            </Link>
          </p>
        )}
      </section>

      {posts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold">From the blog</h2>
          <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 py-5 text-lg font-semibold hover:text-forest"
                >
                  {post.title}
                  <span className="text-sm font-normal text-warm-gray">
                    {formatDate(post.date)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
