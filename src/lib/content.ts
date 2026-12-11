/**
 * Reads content/*.mdx at build time. Server components only (uses fs).
 * Bad frontmatter throws, so a typo fails the build instead of going live.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isTradeSlug, tradeSlugs, type TradeSlug } from "@/data/trades";
import type { Post, PostTag, Project } from "@/lib/types";

type Frontmatter = Record<string, unknown>;

function readCollection(name: string) {
  const dir = path.join(process.cwd(), "content", name);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(dir, file), "utf8"),
      );
      return {
        slug: file.replace(/\.mdx$/, ""),
        where: `content/${name}/${file}`,
        data: data as Frontmatter,
        body: content.trim(),
      };
    });
}

function fail(where: string, message: string): never {
  throw new Error(`${where}: ${message}`);
}

function str(data: Frontmatter, key: string, where: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value) {
    fail(where, `"${key}" must be text in quotes`);
  }
  return value;
}

function date(data: Frontmatter, pattern: RegExp, hint: string, where: string) {
  // YAML turns an unquoted 2026-01-31 into a Date
  const raw = data.date;
  const value =
    raw instanceof Date ? raw.toISOString().slice(0, 10) : String(raw ?? "");
  if (!pattern.test(value)) fail(where, `"date" must look like ${hint}`);
  return value;
}

function list(data: Frontmatter, key: string, where: string): string[] {
  const value = data[key] ?? [];
  if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
    fail(where, `"${key}" must be a list of text`);
  }
  return value as string[];
}

export function getProjects(): Project[] {
  return readCollection("projects")
    .map(({ slug, where, data, body }) => {
      const trades = list(data, "trades", where);
      const unknown = trades.filter((t) => !isTradeSlug(t));
      if (trades.length === 0 || unknown.length > 0) {
        fail(
          where,
          `"trades" needs at least one of: ${tradeSlugs.join(", ")}` +
            (unknown.length ? ` (got ${unknown.join(", ")})` : ""),
        );
      }
      const images = list(data, "images", where);
      for (const src of images) {
        if (!fs.existsSync(path.join(process.cwd(), "public", src))) {
          fail(where, `image not found: public${src}`);
        }
      }
      const status = data.status ?? "done";
      if (status !== "done" && status !== "in-progress") {
        fail(where, `"status" must be done or in-progress`);
      }
      return {
        slug,
        title: str(data, "title", where),
        trades: trades as TradeSlug[],
        description: str(data, "description", where),
        date: date(data, /^\d{4}-\d{2}$/, '"2026-01"', where),
        status: status as Project["status"],
        featured: data.featured === true,
        images,
        materials: list(data, "materials", where),
        techniques: list(data, "techniques", where),
        body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getPosts(): Post[] {
  return readCollection("blog")
    .map(({ slug, where, data, body }) => {
      const tags = list(data, "tags", where);
      const unknown = tags.filter(
        (t) => !isTradeSlug(t) && t !== "finops" && t !== "general",
      );
      if (tags.length === 0 || unknown.length > 0) {
        fail(
          where,
          `"tags" needs at least one of: ${tradeSlugs.join(", ")}, finops, general`,
        );
      }
      return {
        slug,
        title: str(data, "title", where),
        tags: tags as PostTag[],
        excerpt: str(data, "excerpt", where),
        date: date(data, /^\d{4}-\d{2}-\d{2}$/, "2026-01-31", where),
        published: data.published === true,
        body,
      };
    })
    .filter((p) => p.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}
