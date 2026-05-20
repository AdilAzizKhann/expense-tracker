"use client";

import type { Expense, Category } from "@/types";

const CATEGORY_COLORS: Record<Category, string> = {
  food: "#f97316",
  transport: "#3b82f6",
  utilities: "#8b5cf6",
  other: "#6b7280",
};

interface SpendChartProps {
  expenses: Expense[];
}

export default function SpendChart({ expenses }: SpendChartProps) {
  if (expenses.length === 0) return null;

  // Aggregate totals per category
  const totals = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});

  const entries = Object.entries(totals) as [Category, number][];
  if (entries.length === 0) return null;

  const maxValue = Math.max(...entries.map(([, v]) => v));

  const SVG_WIDTH = 400;
  const SVG_HEIGHT = 140;
  const BAR_WIDTH = 48;
  const BAR_AREA_HEIGHT = 90;
  const BOTTOM_PADDING = 32;
  const gap = (SVG_WIDTH - entries.length * BAR_WIDTH) / (entries.length + 1);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
        Spend by Category
      </h2>

      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="w-full"
        aria-label="Bar chart of spend per category"
        role="img"
      >
        {entries.map(([category, value], i) => {
          const barHeight = Math.max(4, (value / maxValue) * BAR_AREA_HEIGHT);
          const x = gap + i * (BAR_WIDTH + gap);
          const y = BAR_AREA_HEIGHT - barHeight + 10;

          return (
            <g key={category}>
              {/* Bar */}
              <rect
                x={x}
                y={y}
                width={BAR_WIDTH}
                height={barHeight}
                rx={4}
                fill={CATEGORY_COLORS[category]}
                fillOpacity={0.85}
              />
              {/* Category label */}
              <text
                x={x + BAR_WIDTH / 2}
                y={SVG_HEIGHT - BOTTOM_PADDING + 14}
                textAnchor="middle"
                fontSize={10}
                fill="#6b7280"
                fontFamily="sans-serif"
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </text>
              {/* Value label above bar */}
              <text
                x={x + BAR_WIDTH / 2}
                y={y - 4}
                textAnchor="middle"
                fontSize={9}
                fill="#374151"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {new Intl.NumberFormat("en-PK", {
                  notation: "compact",
                  maximumFractionDigits: 1,
                }).format(value)}
              </text>
            </g>
          );
        })}

        {/* Baseline */}
        <line
          x1={0}
          y1={BAR_AREA_HEIGHT + 10}
          x2={SVG_WIDTH}
          y2={BAR_AREA_HEIGHT + 10}
          stroke="#e5e7eb"
          strokeWidth={1}
        />
      </svg>
    </div>
  );
}
