import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { useAuth } from "~/stores/useAuth";

export const GetStarted = () => {
  const { user } = useAuth();

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-4 py-24 sm:px-6 lg:py-36 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-[1.1] font-extrabold sm:text-5xl">
            Make your first country link
          </h2>
          <p className="mt-5 text-xl leading-relaxed">
            Pick a default page, add a country, and share one link everywhere.
          </p>
        </div>
        <Button
          asChild
          size="lg"
          className="h-14 bg-foreground px-8 text-lg text-background hover:bg-white focus-visible:outline-foreground"
        >
          <Link
            to={user ? "/geo-redirect" : "/auth/signup"}
            state={user ? null : { from: "/geo-redirect" }}
          >
            {user ? "Go to geo links" : "Create a free account"}
          </Link>
        </Button>
      </div>
    </section>
  );
};
