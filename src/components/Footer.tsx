import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { trades } from "@/data/trades";
import { FacebookIcon, InstagramIcon } from "./Icons";

const pages = [
  { href: "/projects", label: "Projects" },
  { href: "/commissions", label: "Commissions" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const linkClass = "block py-1.5 text-sm text-white/70 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logo.svg"
                alt=""
                width={80}
                height={80}
                className="h-20 w-20 brightness-0 invert"
              />
              <span className="font-display text-lg font-bold">RezWorks</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              Buy it. Learn it. Do it. Serving {site.serviceArea}.
            </p>
            <div className="mt-4 -ml-2.5 flex">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-white/70 transition-colors hover:text-white"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-white/70 transition-colors hover:text-white"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-lg font-semibold">What Rez works on</h2>
            {trades.map((t) => (
              <Link key={t.slug} href={`/works/${t.slug}`} className={linkClass}>
                {t.name}
              </Link>
            ))}
          </div>

          <div>
            <h2 className="mb-3 text-lg font-semibold">Around the site</h2>
            {pages.map((p) => (
              <Link key={p.href} href={p.href} className={linkClass}>
                {p.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-8 text-sm text-white/60">
          &copy; {new Date().getFullYear()} RezWorks
        </p>
      </div>
    </footer>
  );
}
