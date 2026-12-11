import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import TradeIcon from "@/components/TradeIcon";
import { site } from "@/data/site";
import { trades } from "@/data/trades";

export const metadata: Metadata = {
  title: "About",
  description:
    "Eric “Rez” Reznicek: FinOps analyst by day, woodworker, maker, fixer and gardener the rest of the time.",
  alternates: { canonical: "/about" },
};

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function AboutPage() {
  return (
    <>
      <section className={`${container} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}>
        <div className="text-lg leading-relaxed text-warm-gray">
          <h1 className="mb-6 text-5xl font-bold text-charcoal sm:text-6xl">
            Hi, I&apos;m Rez.
          </h1>
          <p>
            My name is Eric Reznicek, but most people call me Rez. I&apos;m
            based in {site.location}, and I have a problem: I can&apos;t stop
            picking up new hobbies. Woodworking turned into handyman work, which
            turned into 3D printing, which turned into gardening, canning and
            automating the house. You see the pattern.
          </p>
          <p className="mt-4">
            By day I work as a FinOps analyst at Hudl, optimizing cloud costs
            and making sense of billing data. By night (and most weekends),
            I&apos;m in the garage, the yard, or wherever the current project
            takes me.
          </p>
          <p className="mt-4">
            RezWorks is the name I gave to all of it. It&apos;s a play on words:
            &ldquo;Rez works&rdquo; (because I do) and &ldquo;Rez&apos;s
            works&rdquo; (everything I&apos;ve built).
          </p>
        </div>
        {/* TODO(rez): swap in a photo of you */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image
            src="/images/projects/cedar-stools/01.jpg"
            alt="Cedar stools Rez made as holiday gifts"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
            loading="eager"
          />
        </div>
      </section>

      <section className="bg-cream-dark/60">
        <div className={`${container} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16`}>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src="/images/projects/nativity-barn/01.jpg"
              alt="The nativity barn Rez built from his grandfather's design"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="text-lg leading-relaxed text-warm-gray">
            <h2 className="mb-6 text-4xl font-bold text-charcoal">Built on legacy</h2>
            <p>
              The projects that mean the most are the ones with a story behind
              them. My Grandpa Roddy used to hand-build nativity barns for
              everyone in the family. After he passed, those barns became more
              than decorations. They became heirlooms.
            </p>
            <p className="mt-4">
              When it came time to build one for our home, I replicated every
              measurement, every angle, every joint. It turned out better than I
              hoped, and it sits in our living room as a reminder that the
              people we love are never really gone.
            </p>
            <p className="mt-4">
              That&apos;s the spirit behind RezWorks. Whether it&apos;s a custom
              desk, Christmas ornaments for the family, or garden planters for a
              kids&apos; center, every project matters because the people behind
              it matter.
            </p>
          </div>
        </div>
      </section>

      <section className={`${container} py-16 sm:py-20`}>
        <h2 className="text-4xl font-bold">What I work on</h2>
        <ul className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">
          {trades.map((trade) => (
            <li key={trade.slug}>
              <Link
                href={`/works/${trade.slug}`}
                className="group grid items-center gap-x-8 gap-y-3 py-7 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_1.4fr]"
              >
                <TradeIcon trade={trade} />
                <h3 className="text-2xl font-semibold group-hover:text-forest">
                  {trade.name}
                </h3>
                <p className="text-warm-gray sm:col-start-2 lg:col-start-3">
                  {trade.highlights.join(", ")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-charcoal text-white">
        <div className={`${container} py-16 sm:py-20`}>
          <h2 className="text-4xl font-bold">Let&apos;s build something</h2>
          <p className="mb-8 mt-4 max-w-2xl text-lg text-white/75">
            Got a project idea? Need a hand with something around the house?
            Want a custom piece for someone special? I&apos;d love to hear about
            it.
          </p>
          <ButtonLink href="/contact" variant="amber">
            Get in touch
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
