import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import { ArrowRight } from "@/components/Icons";
import ProcessSteps from "@/components/ProcessSteps";
import { commissions } from "@/data/commissions";
import { site } from "@/data/site";
import { getProject } from "@/lib/content";

export const metadata: Metadata = {
  title: "Commissions",
  description: `Made-to-order signs, ornaments, furniture and custom pieces from RezWorks in ${site.location}.`,
  alternates: { canonical: "/commissions" },
};

export default function CommissionsPage() {
  const items = commissions.map((item) => {
    const project = getProject(item.example);
    if (!project?.images.length) {
      throw new Error(`Commission "${item.slug}" needs an example project with a photo`);
    }
    return { ...item, image: project.images[0] };
  });

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-4xl font-bold sm:text-5xl">Made to order</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-warm-gray">
          Things I&apos;ve made before and would happily make again, sized and
          styled for you. Don&apos;t see it here? Ask anyway.
        </p>

        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug} className="flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={`Example: ${item.name.toLowerCase()}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <h2 className="mt-5 text-xl font-semibold">{item.name}</h2>
              <p className="mt-1 flex-1 text-warm-gray">{item.description}</p>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-charcoal/10 pt-4">
                <span className="font-medium">
                  {item.startingAt === null
                    ? "Ask for a price"
                    : `Starting at $${item.startingAt.toLocaleString("en-US")}`}
                </span>
                <Link
                  href={`/contact?tab=quote&item=${item.slug}`}
                  aria-label={`Request this: ${item.name}`}
                  className="inline-flex items-center gap-2 py-2 font-semibold text-forest hover:text-forest-light"
                >
                  Request this <ArrowRight />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold sm:text-4xl">How it works</h2>
          <ProcessSteps />
          <div className="mt-12 flex flex-wrap gap-4">
            <ButtonLink href="/contact">Request a quote</ButtonLink>
            <ButtonLink href="/faq" variant="outline">
              Read the FAQ
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
