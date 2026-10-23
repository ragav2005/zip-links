const steps = [
  {
    title: "Someone opens your link",
    text: "From a post, a message or a QR code. Everyone gets the same short link.",
  },
  {
    title: "ZipLinks checks their country",
    text: "It is worked out from their connection, so they never have to pick from a list.",
  },
  {
    title: "They land on the right page",
    text: "If you have not set a page for their country, they go to your default one.",
  },
];

export const RouteSteps = () => (
  <section className="border-y bg-panel">
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-32">
      <h2 className="text-3xl font-extrabold sm:text-4xl">
        What happens when someone clicks
      </h2>
      <ol className="mt-14 grid lg:mt-16 lg:grid-cols-3">
        {steps.map(({ title, text }) => (
          <li
            key={title}
            className="relative border-l-4 border-primary pb-14 pl-8 last:border-transparent last:pb-0 lg:border-t-4 lg:border-l-0 lg:pt-10 lg:pr-14 lg:pb-0 lg:pl-0"
          >
            <span
              className="absolute top-0 -left-3 size-5 rounded-full border-4 border-primary bg-foreground lg:-top-3 lg:left-0"
              aria-hidden="true"
            />
            <h3 className="text-xl leading-tight font-bold">{title}</h3>
            <p className="mt-3 max-w-sm text-lg leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
