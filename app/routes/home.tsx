import HomePage from "~/pages/Home/HomePage";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ZipLinks | One link, a different page for each country" },
    {
      name: "description",
      content: "Shorten links and send visitors in each country to a different page.",
    },
  ];
}

export default function Home() {
  return <HomePage />;
}
