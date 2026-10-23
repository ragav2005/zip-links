import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import AppLayout from "~/components/AppLayout";
import LoadError from "~/components/LoadError";
import Skeleton from "~/components/Skeleton";
import StatStrip from "~/components/StatStrip";
import { Button } from "~/components/ui/button";
import { toastError } from "~/lib/api";
import {
  fillSevenDayTrend,
  fillTodayTrend,
  toDeviceShares,
} from "~/lib/chartUtils";
import { sortDeviceBreakdown, sortGeoDistribution } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type { RecentActivities } from "~/types/RecentActivites";
import type { StatsData } from "~/types/Stats";
import ActivityList from "./components/ActivityList";
import ClickChart from "./components/ClickChart";
import Panel from "./components/Panel";
import ShareBars from "./components/ShareBars";
import TopLinks from "./components/TopLinks";

const clickSeries = {
  key: "clicks",
  label: "Clicks",
  color: "var(--chart-clicks)",
};
const visitorSeries = {
  key: "unique",
  label: "Unique visitors",
  color: "var(--chart-visitors)",
};

const describeChange = (change: number) => {
  if (change === 0) return "Same as the previous 30 days";
  return (
    <>
      <span className={change > 0 ? "text-success" : "text-danger"}>
        {change > 0 ? "▲ Up" : "▼ Down"} {Math.abs(change).toLocaleString()}%
      </span>{" "}
      on the previous 30 days
    </>
  );
};

const DashboardSkeleton = () => (
  <div role="status" aria-label="Loading" className="space-y-6">
    <Skeleton className="h-32" />
    <Skeleton className="h-88" />
    <Skeleton className="h-64" />
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [activities, setActivities] = useState<RecentActivities[] | null>(null);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [isActivityLoading, setIsActivityLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setIsStatsLoading(true);
    try {
      setStats(await authRequest<StatsData>("/api/dashboard/stats"));
    } catch (error) {
      setStats(null);
      toastError(error, "Could not load your stats");
    } finally {
      setIsStatsLoading(false);
    }
  }, []);

  const fetchActivities = useCallback(async () => {
    setIsActivityLoading(true);
    try {
      setActivities(
        await authRequest<RecentActivities[]>("/api/dashboard/activities")
      );
    } catch (error) {
      setActivities(null);
      toastError(error, "Could not load your activity");
    } finally {
      setIsActivityLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    fetchActivities();
  }, [fetchStats, fetchActivities]);

  const todayTrend = useMemo(
    () => fillTodayTrend(stats?.trends.todayClickTrend ?? []),
    [stats]
  );
  const sevenDayTrend = useMemo(
    () => fillSevenDayTrend(stats?.trends.sevenDayTrend ?? []),
    [stats]
  );

  const renderStats = ({ overview, charts, topLinks }: StatsData) => (
    <>
      <StatStrip
        stats={[
          {
            label: "Clicks",
            value: overview.totalClicks.value.toLocaleString(),
            note: describeChange(overview.totalClicks.change),
          },
          {
            label: "Unique visitors",
            value: overview.uniqueClicks.value.toLocaleString(),
            note: describeChange(overview.uniqueClicks.change),
          },
          {
            label: "Links",
            value: overview.totalLinks.value.toLocaleString(),
            note: describeChange(overview.totalLinks.change),
          },
          {
            label: "Clicks per link",
            value: overview.avgClicksPerLink.toLocaleString([], {
              maximumFractionDigits: 1,
            }),
            note: "Average",
          },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Last 7 days" className="lg:col-span-2">
          <ClickChart
            data={sevenDayTrend}
            xKey="date"
            series={[clickSeries, visitorSeries]}
          />
        </Panel>
        <Panel title="Devices">
          <ShareBars
            empty="No clicks yet."
            items={toDeviceShares(
              sortDeviceBreakdown(charts.deviceBreakdown)
            ).map(({ name, value, percentage }) => ({
              name,
              count: value,
              percentage,
            }))}
          />
        </Panel>
        <Panel title="Top links" className="lg:col-span-2">
          <TopLinks links={topLinks} />
        </Panel>
        <Panel title="Countries">
          <ShareBars
            empty="No clicks with a known country yet."
            items={sortGeoDistribution(charts.geoDistribution).map(
              ({ country, clicks, percentage }) => ({
                name: country,
                count: clicks,
                percentage,
              })
            )}
          />
        </Panel>
        <Panel title="Clicks today, by hour" className="lg:col-span-2">
          <ClickChart data={todayTrend} xKey="time" series={[clickSeries]} />
        </Panel>
        <Panel title="Recent activity">
          {activities ? (
            <ActivityList activities={activities} />
          ) : (
            <LoadError
              title="We could not load your activity"
              onRetry={fetchActivities}
            />
          )}
        </Panel>
      </div>
    </>
  );

  return (
    <AppLayout title="Dashboard">
      {isStatsLoading || isActivityLoading ? (
        <DashboardSkeleton />
      ) : !stats ? (
        <LoadError
          title="We could not load your dashboard"
          onRetry={() => {
            fetchStats();
            fetchActivities();
          }}
        />
      ) : stats.overview.totalLinks.value === 0 &&
        stats.overview.totalClicks.value === 0 ? (
        <div className="flex flex-col items-start gap-5 rounded-md border border-dashed border-input px-5 py-10">
          <div>
            <h2 className="text-xl font-bold">Nothing to measure yet</h2>
            <p className="mt-2 text-muted-foreground">
              Create a link and share it. Clicks, countries and devices will
              show up here.
            </p>
          </div>
          <Button asChild>
            <Link to="/shorten">Create a link</Link>
          </Button>
        </div>
      ) : (
        renderStats(stats)
      )}
    </AppLayout>
  );
};

export default Dashboard;
