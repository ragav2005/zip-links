import type { ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Series {
  key: string;
  label: string;
  color: string;
}

interface Props {
  data: Record<string, string | number>[];
  xKey: string;
  series: Series[];
}

const axis = {
  stroke: "var(--input)",
  tick: { fill: "var(--muted-foreground)", fontSize: 14 },
  tickLine: false,
};

const ClickChart = ({ data, xKey, series }: Props) => (
  <ResponsiveContainer width="100%" height={280}>
    <BarChart
      data={data}
      barGap={2}
      margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
    >
      <CartesianGrid vertical={false} stroke="var(--border)" />
      <XAxis dataKey={xKey} minTickGap={16} {...axis} />
      <YAxis allowDecimals={false} width={44} {...axis} axisLine={false} />
      <Tooltip
        isAnimationActive={false}
        cursor={{ fill: "var(--hover)" }}
        contentStyle={{
          background: "var(--row)",
          border: "1px solid var(--input)",
          borderRadius: "var(--radius)",
        }}
        itemStyle={{ color: "var(--foreground)" }}
      />
      {series.length > 1 && (
        <Legend
          align="left"
          verticalAlign="top"
          height={36}
          iconType="square"
          formatter={(label: ReactNode) => (
            <span className="text-foreground">{label}</span>
          )}
        />
      )}
      {series.map(({ key, label, color }) => (
        <Bar
          key={key}
          dataKey={key}
          name={label}
          fill={color}
          maxBarSize={28}
          isAnimationActive={false}
          radius={[4, 4, 0, 0]}
        />
      ))}
    </BarChart>
  </ResponsiveContainer>
);

export default ClickChart;
