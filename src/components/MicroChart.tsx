"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface MicroChartProps {
  metricValue: number;
  metricLabel: string;
}

export default function MicroChart({ metricValue, metricLabel }: MicroChartProps) {
  const isNegative = metricValue < 0;
  const isPercentage = metricLabel.includes("%");

  const prefix = metricValue > 0 ? "+" : "";
  const formattedValue = isPercentage
    ? `${prefix}${metricValue}%`
    : `${prefix}${metricValue.toLocaleString()}`;

  const gradientColor = isNegative ? "#ef4444" : "#f59e0b";

  return (
    <div className="mt-4 rounded-xl border border-white/[0.04] bg-white/[0.02] p-4">
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
          Impact
        </span>
        <span
          className="font-mono text-lg font-bold"
          style={{ color: gradientColor }}
        >
          {formattedValue}
        </span>
      </div>
      <div className="text-xs text-text-secondary">{metricLabel}</div>
    </div>
  );
}
