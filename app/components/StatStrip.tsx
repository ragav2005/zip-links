import type { ReactNode } from "react";

interface Props {
  stats: { label: string; value: ReactNode; note?: ReactNode }[];
}

const StatStrip = ({ stats }: Props) => (
  <dl className="flex flex-wrap gap-px overflow-hidden rounded-md border bg-border">
    {stats.map(({ label, value, note }) => (
      <div
        key={label}
        className="flex min-w-36 flex-1 flex-col bg-panel px-4 py-4 sm:px-5"
      >
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="mt-1 text-3xl font-extrabold">{value}</dd>
        {note && <dd className="mt-1 text-sm text-muted-foreground">{note}</dd>}
      </div>
    ))}
  </dl>
);

export default StatStrip;
