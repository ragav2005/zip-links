interface Props {
  items: { name: string; count: number; percentage: number | string }[];
  empty: string;
}

const ShareBars = ({ items, empty }: Props) =>
  items.length === 0 ? (
    <p className="text-muted-foreground">{empty}</p>
  ) : (
    <ul className="space-y-4">
      {items.map(({ name, count, percentage }) => (
        <li key={name}>
          <div className="flex justify-between gap-4">
            <span className="font-semibold first-letter:uppercase">{name}</span>
            <span className="tabular-nums">
              {count.toLocaleString()}{" "}
              <span className="text-muted-foreground">({percentage}%)</span>
            </span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-accent">
            <div
              className="h-full rounded-full bg-(--chart-clicks)"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );

export default ShareBars;
