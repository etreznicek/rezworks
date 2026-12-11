import { MDXRemote } from "next-mdx-remote/rsc";

/** Renders MDX from content/. Styles live in globals.css under .prose */
export default function Prose({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote source={source} />
    </div>
  );
}
