import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

interface Props {
  title: string;
  className?: string;
  children: ReactNode;
}

const Panel = ({ title, className, children }: Props) => (
  <section className={cn("min-w-0 rounded-md bg-panel p-5 sm:p-6", className)}>
    <h2 className="mb-5 text-xl font-bold">{title}</h2>
    {children}
  </section>
);

export default Panel;
