"use client";

import { useState } from "react";
import { useAdminTheme } from "./AdminThemeContext";

export interface DivisionSlice {
  name: string;
  count: number;
  pct: number;
  color: string;
}

export interface StageBar {
  label: string;
  count: number;
  color: string;
}

interface DivisionPieChartProps {
  slices: DivisionSlice[];
  total: number;
}

export function DivisionPieChart({ slices, total }: DivisionPieChartProps) {
  const { theme } = useAdminTheme();
  const isDark = theme === "dark";
  const [hovered, setHovered] = useState<string | null>(null);

  const nonZero = slices.filter((s) => s.count > 0);
  const sum = nonZero.reduce((acc, s) => acc + s.count, 0) || 1;

  const size = 210;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 80;
  const innerRadius = 48;

  let cumulativeAngle = -Math.PI / 2;

  const describeArc = (startAngle: number, endAngle: number, rOuter: number, rInner: number) => {
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const x1 = cx + rOuter * Math.cos(startAngle);
    const y1 = cy + rOuter * Math.sin(startAngle);
    const x2 = cx + rOuter * Math.cos(endAngle);
    const y2 = cy + rOuter * Math.sin(endAngle);

    const x3 = cx + rInner * Math.cos(endAngle);
    const y3 = cy + rInner * Math.sin(endAngle);
    const x4 = cx + rInner * Math.cos(startAngle);
    const y4 = cy + rInner * Math.sin(startAngle);

    return [
      `M ${x1} ${y1}`,
      `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4} ${y4}`,
      "Z",
    ].join(" ");
  };

  const activeSlice = slices.find((s) => s.name === hovered);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", gap: 24, flexWrap: "wrap" }}>
      {/* SVG Donut / Pie Chart */}
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Leads by Division Pie Chart">
          {nonZero.length === 0 ? (
            <circle cx={cx} cy={cy} r={radius} fill={isDark ? "#27272a" : "#e2e8f0"} />
          ) : nonZero.length === 1 ? (
            <path
              d={describeArc(-Math.PI / 2, Math.PI * 1.499, radius, innerRadius)}
              fill={nonZero[0].color}
            />
          ) : (
            nonZero.map((slice) => {
              const angle = (slice.count / sum) * Math.PI * 2;
              const startAngle = cumulativeAngle;
              const endAngle = cumulativeAngle + angle;
              cumulativeAngle = endAngle;
              const isHovered = hovered === slice.name;

              return (
                <path
                  key={slice.name}
                  d={describeArc(startAngle, endAngle, isHovered ? radius + 5 : radius, innerRadius)}
                  fill={slice.color}
                  stroke={isDark ? "#111114" : "#ffffff"}
                  strokeWidth={2}
                  style={{ cursor: "pointer", transition: "all 0.15s ease" }}
                  onMouseEnter={() => setHovered(slice.name)}
                  onMouseLeave={() => setHovered(null)}
                />
              );
            })
          )}
        </svg>

        {/* Center Label */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            textAlign: "center",
            padding: 12,
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 800, color: isDark ? "#f4f4f5" : "#0f172a", lineHeight: 1.1 }}>
            {activeSlice ? activeSlice.count : total}
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, color: isDark ? "#a1a1aa" : "#64748b", marginTop: 2 }}>
            {activeSlice ? `${activeSlice.pct}%` : "Total Leads"}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, minWidth: 190 }}>
        {slices.map((slice) => (
          <div
            key={slice.name}
            onMouseEnter={() => setHovered(slice.name)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: "6px 10px",
              borderRadius: 8,
              background: hovered === slice.name ? (isDark ? "#18181c" : "#f8fafc") : "transparent",
              cursor: "pointer",
              transition: "background 0.15s ease",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: slice.color,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: isDark ? "#d4d4d8" : "#334155" }}>{slice.name}</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: isDark ? "#f4f4f5" : "#0f172a" }}>
              {slice.count} <span style={{ fontWeight: 500, color: isDark ? "#a1a1aa" : "#64748b" }}>({slice.pct}%)</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PipelineBarChartProps {
  stages: StageBar[];
}

export function PipelineBarChart({ stages }: PipelineBarChartProps) {
  const { theme } = useAdminTheme();
  const isDark = theme === "dark";
  const max = Math.max(...stages.map((s) => s.count), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {stages.map((stage) => {
        const widthPct = Math.round((stage.count / max) * 100);
        return (
          <div key={stage.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span style={{ fontWeight: 600, color: isDark ? "#d4d4d8" : "#334155" }}>{stage.label}</span>
              <span style={{ fontWeight: 700, color: isDark ? "#f4f4f5" : "#0f172a" }}>{stage.count}</span>
            </div>
            <div
              style={{
                height: 10,
                width: "100%",
                background: isDark ? "#18181c" : "#f1f5f9",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${Math.max(widthPct, stage.count > 0 ? 6 : 0)}%`,
                  background: stage.color,
                  borderRadius: 999,
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
