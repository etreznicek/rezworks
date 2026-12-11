const steps = [
  {
    title: "Tell me about it",
    text: "Send the request form with what you need, rough sizes, and when you need it. A napkin sketch counts.",
  },
  {
    title: "Get a quote",
    text: "I'll ask whatever questions I have, then send you a price and a timeline.",
  },
  {
    title: "I build it",
    text: "Once you give the go-ahead, it goes on the bench.",
  },
  {
    title: "It's yours",
    text: "We set up pickup, delivery or install, depending on what it is.",
  },
];

export default function ProcessSteps() {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="border-t-2 border-amber pt-5">
          <h3 className="text-xl font-semibold text-charcoal">
            {i + 1}. {step.title}
          </h3>
          <p className="mt-2 leading-relaxed text-warm-gray">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
