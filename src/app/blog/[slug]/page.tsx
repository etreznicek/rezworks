import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@/components/Icons";
import Prose from "@/components/Prose";
import { getPost, getPosts } from "@/lib/content";
import { formatDate, tagLabel } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  // A static export needs at least one path here, even before the first post
  if (posts.length === 0) return [{ slug: "_placeholder" }];
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-2 py-2 font-medium text-forest hover:text-forest-light"
      >
        <ArrowLeft /> All posts
      </Link>
      <h1 className="text-4xl font-bold sm:text-5xl">{post.title}</h1>
      <p className="mb-10 mt-4 text-warm-gray">
        {formatDate(post.date)} · {post.tags.map(tagLabel).join(", ")}
      </p>
      <Prose source={post.body} />
    </article>
  );
}
