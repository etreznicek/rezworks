import type { Project } from "@/lib/types";

/**
 * How related is `candidate` to `current`? Higher = shown first, 0 = not shown.
 */
function scoreRelated(current: Project, candidate: Project): number {
  // TODO(human): rank better than "shares a trade, yes or no"
  return candidate.trades.some((t) => current.trades.includes(t)) ? 1 : 0;
}

export function getRelatedProjects(
  current: Project,
  all: Project[],
  limit = 3,
): Project[] {
  return all
    .filter((p) => p.slug !== current.slug)
    .map((project) => ({ project, score: scoreRelated(current, project) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ project }) => project);
}
