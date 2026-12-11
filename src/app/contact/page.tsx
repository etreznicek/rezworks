import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ContactForm, { ContactFormBody } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a quote for custom woodworking, 3D printing or home repair in ${site.location}, or ask Rez a question.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:px-8">
      <div>
        <h1 className="text-4xl font-bold sm:text-5xl">
          Let&apos;s talk about your project
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-warm-gray">
          A detailed plan is great. A rough idea is fine too.
        </p>
        <dl className="mt-10 space-y-6">
          <div>
            <dt className="font-semibold">Service area</dt>
            <dd className="mt-1 text-warm-gray">{site.serviceArea}</dd>
          </div>
          <div>
            <dt className="font-semibold">Rather message?</dt>
            <dd className="mt-1 text-warm-gray">
              Find me on{" "}
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-forest underline underline-offset-4"
              >
                Instagram
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Common questions</dt>
            <dd className="mt-1 text-warm-gray">
              Might already be answered in the{" "}
              <Link
                href="/faq"
                className="font-medium text-forest underline underline-offset-4"
              >
                FAQ
              </Link>
            </dd>
          </div>
        </dl>
      </div>
      <Suspense fallback={<ContactFormBody />}>
        <ContactForm />
      </Suspense>
    </section>
  );
}
