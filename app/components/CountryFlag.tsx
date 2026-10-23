import { lazy, Suspense } from "react";

const ReactCountryFlag = lazy(() =>
  import("react-country-flag").then((module) => ({ default: module.default }))
);

const placeholder = <span className="block h-4.5 w-6 bg-accent" />;

const CountryFlag = ({ code }: { code: string }) => (
  <span className="flex w-6 shrink-0" aria-hidden="true">
    <Suspense fallback={placeholder}>
      <ReactCountryFlag
        countryCode={code}
        svg
        alt=""
        style={{ width: "1.5rem", height: "1.125rem" }}
      />
    </Suspense>
  </span>
);

export default CountryFlag;
