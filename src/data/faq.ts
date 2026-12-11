import { site } from "@/data/site";

export interface Faq {
  question: string;
  /** null = waiting on an answer from Rez. Hidden from the site until filled in. */
  answer: string | null;
}

export const faqs: Faq[] = [
  {
    question: "Where do you work?",
    answer: `I'm based in Lincoln and take on jobs in ${site.serviceArea}.`,
  },
  {
    question: "What kind of work do you take on?",
    answer:
      "Custom woodworking, 3D printing and vinyl work, and home repairs and renovation. The gardening, canning and smart home projects are here because I like sharing them, not because they're for hire.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Send the request form with what you need, rough dimensions and when you need it by. I'll follow up with questions, then a price and a timeline.",
  },
  {
    question: "Do I need to know exactly what I want?",
    answer:
      "No. A rough idea is plenty to start with, and figuring out the rest is part of the fun.",
  },
  {
    question: "Can I ask how you made something?",
    answer:
      "Please do. Pick “Ask Rez” on the contact page. Good questions may turn into posts so everyone gets the answer.",
  },
  // TODO(rez): answer these and they'll show up on /faq
  { question: "Do you take a deposit?", answer: null },
  { question: "How long does a custom piece usually take?", answer: null },
  { question: "Are there jobs you won't take?", answer: null },
  { question: "Can I choose the wood or material?", answer: null },
  { question: "Do you ship?", answer: null },
];

export const answeredFaqs = faqs.filter(
  (f): f is Faq & { answer: string } => f.answer !== null,
);
