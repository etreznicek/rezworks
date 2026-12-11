"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { getCommission } from "@/data/commissions";
import { site } from "@/data/site";
import { trades } from "@/data/trades";
import { trackEvent } from "@/lib/analytics";

/*
 * Form names and field names must match public/__forms.html, which is what
 * Netlify reads to know these forms exist.
 */
const tabs = {
  quote: {
    label: "Request a quote",
    form: "quote",
    intro: "For things you'd like me to build, print or fix.",
    messageLabel: "What do you need?",
    placeholder: "Dimensions, materials, style, inspiration. Whatever you've got.",
    submit: "Send quote request",
  },
  ask: {
    label: "Ask Rez",
    form: "ask-rez",
    intro: "Stuck on a project of your own, or curious how I made something? Ask away.",
    messageLabel: "Your question",
    placeholder: "What are you working on, and where are you stuck?",
    submit: "Send question",
  },
  general: {
    label: "Anything else",
    form: "contact",
    intro: "Saying hi counts.",
    messageLabel: "Message",
    placeholder: "What's on your mind?",
    submit: "Send message",
  },
} as const;

type Tab = keyof typeof tabs;
const tabKeys = Object.keys(tabs) as Tab[];

/** Reads ?tab= and ?item= so other pages can link to a prefilled form */
export default function ContactForm() {
  const params = useSearchParams();
  const tab = params.get("tab");
  return (
    <ContactFormBody
      initialTab={tabKeys.find((t) => t === tab) ?? "quote"}
      item={params.get("item")}
    />
  );
}

export function ContactFormBody({
  initialTab = "quote",
  item = null,
}: {
  initialTab?: Tab;
  item?: string | null;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const commission = getCommission(item);
  const current = tabs[tab];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => body.append(key, String(value)));
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Form post failed: ${res.status}`);
      setStatus("sent");
      trackEvent("generate_lead", { form: current.form });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-white p-8 sm:p-10" role="status">
        <h2 className="text-3xl font-bold">Got it. Thanks!</h2>
        <p className="mt-3 text-lg text-warm-gray">
          I&apos;ll get back to you as soon as I can, usually within a day or
          two.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 rounded-full border-2 border-charcoal/20 px-7 py-3 text-sm font-semibold hover:bg-charcoal/5"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="What is this about?">
        {tabKeys.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => {
              setTab(key);
              setStatus("idle");
            }}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              tab === key
                ? "bg-forest text-white"
                : "bg-cream-dark text-charcoal hover:bg-forest/10"
            }`}
          >
            {tabs[key].label}
          </button>
        ))}
      </div>

      <form
        name={current.form}
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl bg-white p-6 shadow-sm sm:p-10"
      >
        <input type="hidden" name="form-name" value={current.form} />
        {/* Spam trap: people never see it, bots fill it in */}
        <p hidden>
          <label>
            Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <p className="text-warm-gray">{current.intro}</p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Name">
            <input className="field" name="name" autoComplete="name" required />
          </Field>
          <Field label="Email">
            <input className="field" name="email" type="email" autoComplete="email" required />
          </Field>
        </div>

        {tab !== "ask" && (
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Phone" optional>
              <input className="field" name="phone" type="tel" autoComplete="tel" />
            </Field>
            {tab === "quote" && (
              <Field label="Best way to reach you">
                <select className="field" name="contact-method">
                  <option>Email</option>
                  <option>Phone</option>
                  <option>Text</option>
                </select>
              </Field>
            )}
          </div>
        )}

        {tab !== "general" && (
          <Field label={tab === "quote" ? "Type of work" : "Topic"}>
            {/* key: start fresh when the tab changes, since the options differ */}
            <select
              key={tab}
              className="field"
              name="trade"
              required
              defaultValue={
                tab === "quote" && commission ? tradeName(commission.trade) : ""
              }
            >
              <option value="" disabled>
                Pick one
              </option>
              {trades
                .filter((t) => tab === "ask" || t.forHire)
                .map((t) => (
                  <option key={t.slug}>{t.name}</option>
                ))}
              <option>Something else</option>
            </select>
          </Field>
        )}

        <Field label={current.messageLabel}>
          <textarea
            className="field"
            name="message"
            rows={5}
            required
            placeholder={current.placeholder}
            defaultValue={commission ? `I'm interested in: ${commission.name}\n\n` : ""}
          />
        </Field>

        {tab === "quote" && (
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Budget" optional>
              <select className="field" name="budget">
                <option>Not sure yet</option>
                <option>Under $100</option>
                <option>$100 to $250</option>
                <option>$250 to $500</option>
                <option>$500 to $1,000</option>
                <option>Over $1,000</option>
              </select>
            </Field>
            <Field label="When do you need it?" optional>
              <select className="field" name="timeline">
                <option>No rush</option>
                <option>As soon as possible</option>
                <option>Within 2 weeks</option>
                <option>Within a month</option>
                <option>2 to 3 months</option>
              </select>
            </Field>
          </div>
        )}

        {status === "error" && (
          <p role="alert" className="rounded-xl bg-rust/10 p-4 text-rust">
            That didn&apos;t send. Your message is still here, so try again in
            a minute, or{" "}
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              message me on Instagram
            </a>
            .
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-forest px-8 py-4 font-semibold text-white transition-colors hover:bg-forest-light disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : current.submit}
        </button>
      </form>
    </div>
  );
}

function tradeName(slug: string) {
  return trades.find((t) => t.slug === slug)?.name ?? "";
}

function Field({
  label,
  optional = false,
  children,
}: {
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-charcoal">
        {label}
        {optional && <span className="text-warm-gray"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}
