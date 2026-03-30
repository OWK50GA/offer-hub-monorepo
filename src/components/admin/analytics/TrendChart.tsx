"use client";

import { Download } from "lucide-react";

export interface TrendDataPoint {
  label: string;
  users: number;
  orders: number;
  revenue: number;
}

interface TrendChartProps {
  data: TrendDataPoint[];
}

const SERIES = [
  { key: "users" as const, label: "Users", color: "#149A9B" },
  { key: "orders" as const, label: "Orders", color: "#15944C" },
  { key: "revenue" as const, label: "Revenue ($)", color: "#d97706" },
];

function exportCSV(data: TrendDataPoint[]) {
  const header = ["Period", "Users", "Orders", "Revenue"].join(",");
  const rows = data.map((d) => [d.label, d.users, d.orders, d.revenue].join(","));
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "analytics-trends.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function TrendChart({ data }: TrendChartProps) {
  const HEIGHT = 200;
  const WIDTH = 600;
  const PADDING = { top: 16, right: 16, bottom: 36, left: 52 };

  const chartW = WIDTH - PADDING.left - PADDING.right;
  const chartH = HEIGHT - PADDING.top - PADDING.bottom;

  const allValues = data.flatMap((d) => [d.users, d.orders, d.revenue]);
  const maxVal = Math.max(...allValues, 1);

  const xStep = data.length > 1 ? chartW / (data.length - 1) : chartW;

  function getPoints(key: "users" | "orders" | "revenue") {
    return data.map((d, i) => ({
      x: PADDING.left + i * xStep,
      y: PADDING.top + chartH - (d[key] / maxVal) * chartH,
      value: d[key],
    }));
  }

  function toPath(points: { x: number; y: number }[]) {
    return points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
  }

  return (
    <div className="rounded-2xl bg-background p-6 shadow-raised">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-text-secondary">Trends over time</p>
        <button
          onClick={() => exportCSV(data)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-primary bg-background shadow-raised-sm hover:shadow-raised transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Export trends as CSV"
        >
          <Download size={13} />
          Export CSV
        </button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4">
        {SERIES.map((s) => (
          <div key={s.key} className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-full" style={{ background: s.color }} />
            <span className="text-xs text-text-secondary">{s.label}</span>
          </div>
        ))}
      </div>

      {/* SVG chart */}
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full min-w-[320px]"
          aria-label="Platform trends chart"
        >
          {/* Y-axis gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = PADDING.top + chartH - t * chartH;
            return (
              <g key={t}>
                <line
                  x1={PADDING.left} x2={PADDING.left + chartW}
                  y1={y} y2={y}
                  stroke="var(--color-border)"
                  strokeWidth={0.5}
                  strokeDasharray="4 4"
                />
                <text
                  x={PADDING.left - 6} y={y + 4}
                  textAnchor="end" fontSize={9}
                  fill="var(--color-text-secondary)"
                >
                  {Math.round(maxVal * t).toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* Series lines + dots */}
          {SERIES.map((s) => {
            const points = getPoints(s.key);
            return (
              <g key={s.key}>
                <path
                  d={toPath(points)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {points.map((p, i) => (
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r={4} fill={s.color} />
                    <circle cx={p.x} cy={p.y} r={2} fill="var(--color-bg-base)" />
                    {/* Tooltip-style value label on hover via title */}
                    <title>{`${s.label}: ${p.value.toLocaleString()}`}</title>
                  </g>
                ))}
              </g>
            );
          })}

          {/* X-axis labels */}
          {data.map((d, i) => (
            <text
              key={d.label}
              x={PADDING.left + i * xStep} y={HEIGHT - 8}
              textAnchor="middle" fontSize={9}
              fill="var(--color-text-secondary)"
            >
              {d.label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}
