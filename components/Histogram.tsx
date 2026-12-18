"use client";

import React, { useSyncExternalStore } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export interface HistogramBin {
  bin: string;
  count: number;
}

const DEFAULT_BINS: HistogramBin[] = [
  { bin: "0", count: 18 },
  { bin: "64", count: 42 },
  { bin: "128", count: 58 },
  { bin: "192", count: 37 },
  { bin: "255", count: 14 },
];

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface HistogramProps {
  data?: HistogramBin[];
}

/** Recharts bar chart displaying dummy pixel intensity distribution. */
export default function Histogram({ data = DEFAULT_BINS }: HistogramProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return (
    <div className="bg-[#191E29]/80 border border-[#292F3B] rounded-2xl p-3.5 sm:p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold text-[#F5F5F5] tracking-tight">
          Histogram
        </h3>
        <span className="text-[11px] font-medium text-[#9AA3B2]">
          Distribusi Intensitas (0–255)
        </span>
      </div>

      <div className="w-full h-36 xl:h-44">
        {isClient ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
              barCategoryGap="12%"
            >
              <CartesianGrid
                stroke="#292F3B"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="bin"
                stroke="#9AA3B2"
                tick={{ fill: "#9AA3B2", fontSize: 11 }}
                axisLine={{ stroke: "#292F3B" }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 60]}
                ticks={[0, 10, 20, 30, 40, 50, 60]}
                stroke="#9AA3B2"
                tick={{ fill: "#9AA3B2", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(209, 255, 114, 0.06)" }}
                contentStyle={{
                  backgroundColor: "#1D222E",
                  borderColor: "#292F3B",
                  borderRadius: "10px",
                  color: "#F5F5F5",
                  fontSize: "12px",
                }}
                labelStyle={{ color: "#D1FF72", fontWeight: 700 }}
                formatter={(value) => [`${value}%`, "Frekuensi"]}
                labelFormatter={(label) => `Intensitas ${label}`}
              />
              <Bar
                dataKey="count"
                fill="#D1FF72"
                radius={[6, 6, 0, 0]}
                maxBarSize={110}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full rounded-xl bg-[#1D222E]/40 animate-pulse" />
        )}
      </div>
    </div>
  );
}
