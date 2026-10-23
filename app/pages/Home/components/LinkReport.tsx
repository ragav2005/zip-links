const countries = [
  { name: "India", clicks: 742 },
  { name: "Germany", clicks: 318 },
  { name: "United States", clicks: 224 },
];

const total = countries.reduce((sum, { clicks }) => sum + clicks, 0);

const features = [
  {
    title: "Choose the ending",
    text: "Use a name people can read and remember, or let ZipLinks make a short code.",
  },
  {
    title: "Change where a country goes",
    text: "Add or remove a country at any time. The short link you already shared stays the same.",
  },
  {
    title: "See who clicked",
    text: "Clicks, unique visitors, countries and devices for all your links in one dashboard.",
  },
];

export const LinkReport = () => (
  <section className="mx-auto grid max-w-6xl gap-16 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-24 lg:py-32">
    <div>
      <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl">
        Know which countries your clicks come from
      </h2>
      <dl className="mt-12 divide-y border-y">
        {features.map(({ title, text }) => (
          <div key={title} className="py-7">
            <dt className="text-xl font-bold">{title}</dt>
            <dd className="mt-2 text-lg leading-relaxed text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
    <figure className="self-center rounded-md border bg-panel p-6 sm:p-10">
      <p className="text-muted-foreground">Total clicks</p>
      <p className="text-5xl font-extrabold">{total.toLocaleString("en-US")}</p>
      <ul className="mt-10 space-y-7">
        {countries.map(({ name, clicks }) => (
          <li key={name}>
            <div className="flex justify-between gap-4 font-semibold">
              <span>{name}</span>
              <span className="tabular-nums">{clicks}</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-accent">
              <div
                className="h-full rounded-full bg-(--chart-clicks)"
                style={{ width: `${(clicks / total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-10 text-sm text-muted-foreground">
        Sample numbers, to show what a report looks like.
      </figcaption>
    </figure>
  </section>
);
