import { useCallback, useEffect, useState } from "react";
import AppLayout from "~/components/AppLayout";
import LoadError from "~/components/LoadError";
import { RowsSkeleton } from "~/components/Skeleton";
import StatStrip from "~/components/StatStrip";
import { toastError } from "~/lib/api";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";
import GeoLinkPanel from "./components/GeoLinkPanel";
import NewGeoLinkDialog from "./components/NewGeoLinkDialog";

interface Stats {
  totalGeoClicks: number;
  totalGeoRules: number;
  countriesTargeted: string[];
}

const GeoRedirect = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [geoLinks, setGeoLinks] = useState<ShortenedUrl[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  const fetchGeoLinks = useCallback(async () => {
    setIsLoading(true);
    setLoadFailed(false);
    try {
      setGeoLinks(await authRequest<ShortenedUrl[]>("/api/url/get-geo-urls"));
    } catch (err) {
      setLoadFailed(true);
      toastError(err, "Could not load your geo links");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      setStats(await authRequest<Stats>("/api/dashboard/geo-stats"));
    } catch (err) {
      setStats(null);
      toastError(err, "Could not load your geo stats");
    }
  }, []);

  useEffect(() => {
    fetchGeoLinks();
    fetchStats();
  }, [fetchGeoLinks, fetchStats]);

  return (
    <AppLayout
      title="Geo links"
      description="One short link that opens a different page in each country."
      action={
        <NewGeoLinkDialog setGeoLinks={setGeoLinks} onChange={fetchStats} />
      }
    >
      {isLoading ? (
        <RowsSkeleton />
      ) : loadFailed ? (
        <LoadError
          title="We could not load your geo links"
          onRetry={() => {
            fetchGeoLinks();
            fetchStats();
          }}
        />
      ) : geoLinks.length === 0 ? (
        <div className="rounded-md border border-dashed border-input px-5 py-10">
          <h2 className="text-xl font-bold">No geo links yet</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Create one with a default page, then add the countries that should
            go somewhere else.
          </p>
        </div>
      ) : (
        <>
          <StatStrip
            stats={[
              {
                label: "Clicks sent to a country page",
                value: stats?.totalGeoClicks.toLocaleString() ?? "–",
              },
              {
                label: "Countries",
                value: stats?.countriesTargeted.length ?? "–",
              },
              { label: "Country rules", value: stats?.totalGeoRules ?? "–" },
            ]}
          />
          <section aria-label="Your geo links" className="space-y-6">
            {geoLinks.map((link) => (
              <GeoLinkPanel
                key={link._id}
                link={link}
                setGeoLinks={setGeoLinks}
                onChange={fetchStats}
              />
            ))}
          </section>
        </>
      )}
    </AppLayout>
  );
};

export default GeoRedirect;
