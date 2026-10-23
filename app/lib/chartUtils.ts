import type { StatsData } from "~/types/Stats";

const DAY_MS = 24 * 60 * 60 * 1000;

export const fillTodayTrend = (
  trend: StatsData["trends"]["todayClickTrend"],
  now = new Date()
) => {
  const clicksByHour = new Map(
    trend.map(({ time, clicks }) => [parseInt(time, 10), clicks])
  );
  const lastHour = Math.max(now.getUTCHours(), ...clicksByHour.keys());

  return Array.from({ length: lastHour + 1 }, (_, hour) => ({
    time: new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), hour)
    ).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
    clicks: clicksByHour.get(hour) ?? 0,
  }));
};

export const fillSevenDayTrend = (
  trend: StatsData["trends"]["sevenDayTrend"],
  now = new Date()
) => {
  const trendByDate = new Map(trend.map((day) => [day.date, day]));

  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(now.getTime() - (6 - index) * DAY_MS);
    const entry = trendByDate.get(day.toISOString().slice(0, 10));

    return {
      date: day.toLocaleDateString([], {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }),
      clicks: entry?.clicks ?? 0,
      unique: entry?.unique ?? 0,
    };
  });
};

export const toDeviceShares = (
  devices: StatsData["charts"]["deviceBreakdown"]
) => {
  const total = devices.reduce((sum, device) => sum + device.value, 0);

  return devices.map((device) => ({
    ...device,
    percentage: total > 0 ? Math.round((device.value / total) * 1000) / 10 : 0,
  }));
};
