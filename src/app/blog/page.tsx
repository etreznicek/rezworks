import type { Metadata } from "next";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import { site } from "@/data/site";
import { getPosts } from "@/lib/content";
import { formatDate, tagLabel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Project breakdowns, experiments, FinOps and whatever else is on Rez's mind.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">From the workshop</h1>
      <p className="mt-5 max-w-2xl text-lg text-warm-gray">
        Project breakdowns, experiments, FinOps, and whatever else is on my
        mind.
      </p>

      {posts.length > 0 ? (
        <ul className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block py-8">
                <p className="text-sm text-warm-gray">
                  {formatDate(post.date)} · {post.tags.map(tagLabel).join(", ")}
                </p>
                <h2 className="mt-2 text-2xl font-bold group-hover:text-forest">
                  {post.title}
                </h2>
                <p className="mt-2 text-lg text-warm-gray">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12 rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <h2 className="text-2xl font-bold">First post is still on the bench</h2>
          <p className="mb-8 mt-3 max-w-xl text-lg text-warm-gray">
            Got something you&apos;d like me to write about? Ask, and it might
            jump the line. Until then, the day-to-day is on{" "}
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-forest underline underline-offset-4"
            >
              Instagram
            </a>
            .
          </p>
          <ButtonLink href="/contact?tab=ask">Ask Rez a question</ButtonLink>
        </div>
      )}
    </section>
  );
}
