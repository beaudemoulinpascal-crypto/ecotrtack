"use client";

import {
  RadialBarChart as RechartsRadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";
import { RadialChartProps } from "@/types";

export function RadialChart({
  value,
  maxValue,
  color = "#10b981",
  size = 200,
  thickness = 20,
  label,
}: RadialChartProps) {
  const percentage = Math.round((value / maxValue) * 100);

  const data = [
    {
      name: label || "Progress",
      value: percentage,
      fill: color,
    },
  ];

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadialBarChart
          cx="50%"
          cy="50%"
          innerRadius={size / 2 - thickness - 10}
          outerRadius={size / 2 - 10}
          barSize={thickness}
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: "rgba(255, 255, 255, 0.1)" }}
            dataKey="value"
            cornerRadius={10}
            animationDuration={1500}
          />
        </RechartsRadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-3xl font-bold" style={{ color }}>
          {percentage}%
        </div>
        {label && (
          <div className="text-xs text-muted-foreground mt-1">{label}</div>
        )}
      </div>
    </div>
  );
}
