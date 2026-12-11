import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import { answeredFaqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "How quotes, custom work and questions work at RezWorks.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">Good questions</h1>
      <dl className="mt-12 divide-y divide-charcoal/10">
        {answeredFaqs.map((faq) => (
          <div key={faq.question} className="py-7 first:pt-0">
            <dt className="font-display text-xl font-semibold">{faq.question}</dt>
            <dd className="mt-2 text-lg leading-relaxed text-warm-gray">
              {faq.answer}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-10">
        <ButtonLink href="/contact?tab=ask">Ask something else</ButtonLink>
      </div>
    </section>
  );
}
