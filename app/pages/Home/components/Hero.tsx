import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import Field, { describeField } from "~/components/Field";
import RouteSign from "~/components/RouteSign";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { isValidUrl, normalizeUrl } from "~/lib/utils";
import { useAuth } from "~/stores/useAuth";

const exampleLink = `${normalizeUrl(import.meta.env.VITE_SITE_URL ?? "")}/summer`;

const exampleRoutes = [
  { country: "India", destination: "store.example.in" },
  { country: "Germany", destination: "store.example.de" },
  { country: "Everyone else", destination: "store.example.com" },
];

export const Hero = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidUrl(url)) {
      setError("enter a full link, like example.com/page");
      return;
    }
    navigate(user ? "/shorten" : "/auth/signup", {
      state: { url: url.trim() },
    });
  };

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-20 px-4 py-20 sm:px-6 lg:min-h-[calc(90svh-4rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-10">
      <div>
        <h1 className="text-[2.5rem] leading-[1.1] font-extrabold sm:text-6xl lg:text-[4rem]">
          One link. A different page for each country.
        </h1>
        <p className="mt-8 max-w-xl text-xl leading-relaxed text-muted-foreground">
          Send visitors in India to your .in store, Germany to your .de store,
          and everyone else to .com. Or just make a long link short.
        </p>
        <form onSubmit={handleSubmit} noValidate className="mt-12 max-w-xl">
          <Field
            id="hero-url"
            label="Link to shorten"
            error={error}
            hint={
              user
                ? "You can choose the short name on the next page."
                : "You need a free account. We keep your link while you sign up."
            }
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                {...describeField("hero-url", error, true)}
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError(null);
                }}
                inputMode="url"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="Paste a long link"
                className="h-14 px-4 text-lg"
              />
              <Button type="submit" size="lg" className="h-14 px-7 text-lg">
                Shorten link
              </Button>
            </div>
          </Field>
        </form>
      </div>
      <RouteSign link={exampleLink} routes={exampleRoutes} />
    </section>
  );
};
