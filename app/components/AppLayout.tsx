import type { ReactNode } from "react";
import Footer from "~/components/Footer";
import { Navigation } from "~/pages/Home/components/Navigation";

interface Props {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}

const AppLayout = ({ title, description, action, children }: Props) => (
  <div className="flex min-h-screen flex-col">
    <Navigation />
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          {description && (
            <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </main>
    <Footer />
  </div>
);

export default AppLayout;
