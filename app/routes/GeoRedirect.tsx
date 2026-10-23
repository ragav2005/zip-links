import type { Route } from "../+types/root";
import GeoRedirectPage from "~/pages/GeoRedirect/GeoRedirect";
import ProtectedRoute from "~/components/ProtectedRoute";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Geo links | ZipLinks" },
    {
      name: "description",
      content: "Send visitors to a different page for each country.",
    },
  ];
}

const GeoRedirect = () => {
  return (
    <ProtectedRoute>
      <GeoRedirectPage />
    </ProtectedRoute>
  );
};

export default GeoRedirect;
