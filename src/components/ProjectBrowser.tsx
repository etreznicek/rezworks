"use client";

import { useSearchParams } from "next/navigation";
import { isTradeSlug, trades, type TradeSlug } from "@/data/trades";
import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";

type Filter = TradeSlug | "all";

/** The filter lives in the URL (?trade=woodworking) so a filtered view can be linked */
export default function ProjectBrowser({ projects }: { projects: Project[] }) {
  const param = useSearchParams().get("trade");
  return (
    <ProjectGrid projects={projects} active={isTradeSlug(param) ? param : "all"} />
  );
}

/** Also used on its own as the static HTML, before the URL is known */
export function ProjectGrid({
  projects,
  active,
}: {
  projects: Project[];
  active: Filter;
}) {
  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Everything" },
    ...trades.map((t) => ({ value: t.slug, label: t.name })),
  ];
  const shown =
    active === "all"
      ? projects
      : projects.filter((p) => p.trades.includes(active));

  function select(value: Filter) {
    // Next keeps useSearchParams in sync with history.replaceState
    window.history.replaceState(
      null,
      "",
      value === "all" ? "/projects" : `/projects?trade=${value}`,
    );
  }

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by trade">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={active === value}
            onClick={() => select(value)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              active === value
                ? "bg-forest text-white"
                : "bg-cream-dark text-charcoal hover:bg-forest/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-lg text-warm-gray">
          Nothing posted here yet. The work exists, the photos don&apos;t.
        </p>
      )}
    </>
  );
}
