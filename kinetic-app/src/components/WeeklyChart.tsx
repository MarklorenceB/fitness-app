"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface WeeklyChartProps {
  data: { day: string; steps: number }[];
  goal: number;
}

export default function WeeklyChart({ data, goal }: WeeklyChartProps) {
  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="20%">
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#a8abb1", fontSize: 11, fontFamily: "Manrope" }}
          />
          <YAxis hide />
          <Bar dataKey="steps" radius={[8, 8, 0, 0]} maxBarSize={32}>
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.steps >= goal ? "#bcff5f" : "#679cff"}
                fillOpacity={entry.steps >= goal ? 1 : 0.6}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
