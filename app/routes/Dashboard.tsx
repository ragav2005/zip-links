import Dashboard from "~/pages/Dashboard/Dashboard";
import ProtectedRoute from "~/components/ProtectedRoute";
import type { Route } from "../+types/root";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard | ZipLinks" },
    {
      name: "description",
      content: "Clicks, countries and devices for your links.",
    },
  ];
}

const GeoRedirect = () => {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
};

export default GeoRedirect;
