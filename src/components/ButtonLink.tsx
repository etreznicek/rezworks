import Link from "next/link";

const variants = {
  amber: "bg-amber-light text-charcoal hover:bg-amber",
  forest: "bg-forest text-white hover:bg-forest-light",
  outline:
    "border-2 border-charcoal/20 text-charcoal hover:bg-charcoal/5",
  outlineLight: "border-2 border-white/30 text-white hover:bg-white/10",
};

export default function ButtonLink({
  href,
  variant = "forest",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
