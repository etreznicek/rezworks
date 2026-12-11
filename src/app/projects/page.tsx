import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectBrowser, { ProjectGrid } from "@/components/ProjectBrowser";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Builds, fixes, prints and everything in between, filterable by trade.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  // The grid runs in the browser, so don't ship it the full write-ups
  const projects = getProjects().map((p) => ({ ...p, body: "" }));

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">The projects</h1>
      <p className="mb-10 mt-5 max-w-2xl text-lg text-warm-gray">
        A running collection of builds, fixes, prints, and everything in
        between. If I made it, it&apos;s probably here.
      </p>
      <Suspense fallback={<ProjectGrid projects={projects} active="all" />}>
        <ProjectBrowser projects={projects} />
      </Suspense>
    </section>
  );
}
