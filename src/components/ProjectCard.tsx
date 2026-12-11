import Link from "next/link";
import Image from "next/image";
import { getTrade } from "@/data/trades";
import type { Project } from "@/lib/types";
import { PlaceholderImage } from "./PlaceholderImage";

export default function ProjectCard({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
    >
      <div
        className={`relative overflow-hidden ${large ? "aspect-[4/3] lg:aspect-auto lg:min-h-80 lg:flex-1" : "aspect-[4/3]"}`}
      >
        {project.images.length > 0 ? (
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <PlaceholderImage trade={getTrade(project.trades[0])} />
        )}
      </div>
      <div className="p-5">
        <p className="mb-1.5 text-sm font-medium text-forest">
          {project.trades.map((t) => getTrade(t).name).join(" · ")}
        </p>
        <h3
          className={`font-semibold text-charcoal transition-colors group-hover:text-forest ${large ? "text-2xl" : "text-lg"}`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-warm-gray">{project.description}</p>
      </div>
    </Link>
  );
}
