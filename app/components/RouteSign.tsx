import { cn } from "~/lib/utils";

interface Props {
  link: string;
  routes: { country: string; destination: string }[];
  className?: string;
}

const armStyles = ["ml-[12%]", "sign-arrow-left mr-[16%]", "ml-[6%]"];

const RouteSign = ({ link, routes, className }: Props) => (
  <figure className={className}>
    <figcaption className="mb-8">
      <span className="block text-base text-muted-foreground">
        Example link
      </span>
      <span className="block mt-1 text-2xl font-extrabold wrap-anywhere">
        {link}
      </span>
    </figcaption>
    <div className="relative pb-12">
      <div
        className="absolute -top-4 bottom-0 left-1/2 w-3 -translate-x-1/2 rounded-t-sm bg-input"
        aria-hidden="true"
      />
      <ul className="relative space-y-5">
        {routes.map(({ country, destination }, index) => (
          <li
            key={country}
            className={cn(
              "sign-arrow text-primary-foreground sm:[--sign-height:7rem]",
              armStyles[index % armStyles.length]
            )}
          >
            <span className="block text-2xl leading-tight font-extrabold sm:text-3xl">
              {country}
            </span>
            <span className="mt-1 block truncate">{destination}</span>
          </li>
        ))}
      </ul>
    </div>
  </figure>
);

export default RouteSign;
