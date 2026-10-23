import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import Logo from "~/components/Logo";
import type { AuthState } from "~/lib/authRedirect";
import { cn } from "~/lib/utils";

interface Props {
  title: string;
  switchText: string;
  switchLabel: string;
  switchTo: string;
  children: ReactNode;
}

const AuthLayout = ({
  title,
  switchText,
  switchLabel,
  switchTo,
  children,
}: Props) => {
  const state = useLocation().state as AuthState | null;

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <main className="flex flex-col px-4 py-6 sm:px-10">
        <Link to="/" aria-label="ZipLinks home" className="self-start">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="text-4xl font-extrabold">{title}</h1>
          <p className="mt-3 text-muted-foreground">
            {switchText}{" "}
            <Link
              to={switchTo}
              state={state}
              className="font-semibold text-link underline underline-offset-4"
            >
              {switchLabel}
            </Link>
          </p>
          {state?.url && (
            <p className="mt-6 rounded-md bg-secondary px-4 py-3">
              Your link is saved for the next step:
              <span className="block truncate font-semibold">{state.url}</span>
            </p>
          )}
          {children}
        </div>
      </main>
      <aside className="hidden flex-col justify-center gap-12 bg-primary px-12 text-primary-foreground lg:flex xl:px-20">
        <p className="max-w-lg text-5xl leading-[1.1] font-extrabold">
          One link. A different page for each country.
        </p>
        <ul className="max-w-md space-y-5 text-2xl font-extrabold text-background [--sign-fill:var(--foreground)]">
          {["India", "Germany", "Everyone else"].map((country, index) => (
            <li
              key={country}
              className={cn(
                "sign-arrow [--sign-height:4.5rem]",
                index % 2 ? "sign-arrow-left mr-[14%]" : "ml-[14%]"
              )}
            >
              {country}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default AuthLayout;
