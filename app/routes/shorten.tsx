import Shorten from "~/pages/shorten/Shorten";
import ProtectedRoute from "~/components/ProtectedRoute";
import type { Route } from "../+types/root";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Links | ZipLinks" },
    {
      name: "description",
      content: "Create and manage your short links.",
    },
  ];
}

const shorten = () => {
  return (
    <ProtectedRoute>
      <Shorten />
    </ProtectedRoute>
  );
};

export default shorten;
