import Image from "next/image";
import Link from "next/link";
import AnimateIn, { StaggerContainer, StaggerItem } from "@/components/AnimateIn";
import ButtonLink from "@/components/ButtonLink";
import { ArrowRight } from "@/components/Icons";
import ProjectCard from "@/components/ProjectCard";
import TradeIcon from "@/components/TradeIcon";
import { site } from "@/data/site";
import { trades } from "@/data/trades";
import { getPosts, getProjects } from "@/lib/content";
import { formatDate } from "@/lib/format";

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const heroPhotos = [
  {
    src: "/images/projects/cedar-stools/01.jpg",
    alt: "Three small cedar stools with live edge tops",
    className: "row-span-2",
  },
  {
    src: "/images/projects/nativity-barn/01.jpg",
    alt: "Handmade wooden nativity barn",
    className: "",
  },
  {
    src: "/images/projects/happiness-tee/01.jpg",
    alt: "Yellow t-shirt with a serotonin molecule printed on it",
    className: "",
  },
];

export default function Home() {
  const featured = getProjects()
    .filter((p) => p.featured)
    .slice(0, 5);
  const posts = getPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal text-white">
        <div
          className={`${container} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24`}
        >
          <div>
            <p className="mb-5 font-medium text-amber-light">{site.location}</p>
            <h1 className="text-5xl font-bold leading-[1.08] sm:text-6xl xl:text-7xl">
              Rez works. <span className="text-amber-light">On everything.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Woodworking. 3D printing. Home repairs. Canning. Home automation.
              If it can be built, grown or fixed, I&apos;m probably already
              working on it.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/projects" variant="amber">
                See the work <ArrowRight />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outlineLight">
                Request a quote
              </ButtonLink>
            </div>
          </div>

          <div className="grid aspect-[5/4] grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 sm:gap-4 lg:aspect-square">
            {heroPhotos.map((photo) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden rounded-2xl ${photo.className}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trades */}
      <section className="py-20 sm:py-28">
        <div className={container}>
          <AnimateIn className="mb-12 max-w-2xl">
            <h2 className="text-4xl font-bold sm:text-5xl">Jack of all trades</h2>
            <p className="mt-4 text-lg text-warm-gray">
              The hobby list keeps growing. The common thread? I love making
              things with my hands, and I&apos;m always picking up something new.
            </p>
          </AnimateIn>
          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {trades.map((trade, i) => (
              <StaggerItem
                key={trade.slug}
                className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <Link
                  href={`/works/${trade.slug}`}
                  className="group flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <TradeIcon trade={trade} />
                  <h3 className="mt-5 text-2xl font-semibold transition-colors group-hover:text-forest">
                    {trade.name}
                  </h3>
                  <p className="mt-2 flex-1 leading-relaxed text-warm-gray">
                    {trade.blurb}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest">
                    {trade.forHire ? "Taking jobs" : "Sharing for fun"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-cream-dark/60 py-20 sm:py-28">
        <div className={container}>
          <AnimateIn className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="text-4xl font-bold sm:text-5xl">Some favorites</h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 py-2 font-semibold text-forest hover:text-forest-light"
            >
              All projects <ArrowRight />
            </Link>
          </AnimateIn>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((project, i) => (
              <StaggerItem
                key={project.slug}
                className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}
              >
                <ProjectCard project={project} large={i === 0} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* About */}
      <section className="py-20 sm:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <AnimateIn preset="fadeLeft">
            <div className="flex flex-col gap-16 rounded-3xl bg-charcoal p-8 text-white sm:p-12">
              <div className="flex gap-12">
                <div>
                  <p className="font-display text-5xl font-bold text-amber-light">15+</p>
                  <p className="mt-1 text-sm text-white/70">years building</p>
                </div>
                <div>
                  <p className="font-display text-5xl font-bold text-amber-light">50+</p>
                  <p className="mt-1 text-sm text-white/70">projects done</p>
                </div>
              </div>
              <figure>
                <blockquote className="font-display text-2xl font-bold italic leading-snug sm:text-3xl">
                  &ldquo;Every project tells a story. I just help bring it to
                  life.&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-white/70">
                  Eric &ldquo;Rez&rdquo; Reznicek
                </figcaption>
              </figure>
            </div>
          </AnimateIn>
          <AnimateIn preset="fadeRight">
            <h2 className="text-4xl font-bold sm:text-5xl">
              Built on family, fueled by sawdust
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-warm-gray">
              RezWorks started the way most good things do: in a garage, with a
              vague plan and too much ambition. I&apos;m Eric (most people call
              me Rez), and I&apos;ve been building things for as long as I can
              remember.
            </p>
            <p className="mb-8 mt-4 text-lg leading-relaxed text-warm-gray">
              What started with woodworking has spiraled into 3D printing, home
              repair, gardening, canning and home automation. Basically, if I
              can make it, I will.
            </p>
            <ButtonLink href="/about">
              The full story <ArrowRight />
            </ButtonLink>
          </AnimateIn>
        </div>
      </section>

      {/* Blog: appears once there's a published post */}
      {posts.length > 0 && (
        <section className="bg-charcoal py-20 text-white sm:py-28">
          <div className={container}>
            <h2 className="text-4xl font-bold sm:text-5xl">From the workshop</h2>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid gap-2 py-7 sm:grid-cols-[1fr_auto] sm:gap-8"
                  >
                    <span>
                      <span className="font-display text-2xl font-semibold group-hover:text-amber-light">
                        {post.title}
                      </span>
                      <span className="mt-1 block text-white/70">{post.excerpt}</span>
                    </span>
                    <span className="text-sm text-white/60">{formatDate(post.date)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-cream-dark py-20 sm:py-28">
        <AnimateIn className={`${container} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end`}>
          <div>
            <h2 className="text-4xl font-bold sm:text-5xl">Got a project in mind?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-warm-gray">
              Custom furniture, a 3D-printed part, a dishwasher that gave up, or
              something you&apos;ve been sketching on a napkin. Let&apos;s make
              it happen.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <ButtonLink href="/contact" variant="amber">
              Request a quote
            </ButtonLink>
            <ButtonLink href="/commissions" variant="outline">
              See commissions
            </ButtonLink>
          </div>
        </AnimateIn>
      </section>
    </>
  );
}
