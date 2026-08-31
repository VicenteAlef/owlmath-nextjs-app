"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatCompactCurrency, formatCurrency } from "@/lib/formatters";
import { InvestmentAssetResult } from "@/lib/math/investments";

interface Props {
  assets: InvestmentAssetResult[];
  totalInvested?: number;
}

const COLORS = ["#10b981", "#0284c7", "#6366f1", "#f59e0b"];

export function InvestmentComparisonChart({ assets }: Props) {
  if (!assets || assets.length === 0) return null;

  return (
    <div className="w-full h-80 sm:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={assets}
          margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-800"
          />
          <XAxis
            dataKey="name"
            stroke="currentColor"
            className="text-xs text-slate-500 dark:text-slate-400"
            interval={0}
            tick={({ x, y, payload }) => (
              <g transform={`translate(${x},${y})`}>
                <text
                  x={0}
                  y={0}
                  dy={16}
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {payload.value.split(" ")[0]}
                </text>
              </g>
            )}
          />
          <YAxis
            tickFormatter={(val) => formatCompactCurrency(val)}
            stroke="currentColor"
            className="text-xs text-slate-500 dark:text-slate-400"
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0]?.payload as InvestmentAssetResult;
                if (!item) return null;

                return (
                  <div className="rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 border border-slate-200 dark:border-slate-800 shadow-xl text-xs space-y-1.5 min-w-[210px]">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-1">
                      <span className="font-bold text-slate-800 dark:text-slate-100">
                        {item.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold">
                        {item.badge}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Total Investido:</span>
                      <span className="font-semibold">{formatCurrency(item.totalInvested)}</span>
                    </div>

                    <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                      <span>Lucro Líquido:</span>
                      <span className="font-semibold">+{formatCurrency(item.netProfit)}</span>
                    </div>

                    {item.taxAmount > 0 && (
                      <div className="flex justify-between items-center text-rose-500 dark:text-rose-400 text-[11px]">
                        <span>IR Descontado ({item.taxRate}%):</span>
                        <span>-{formatCurrency(item.taxAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-1 border-t border-slate-200 dark:border-slate-800 font-bold text-slate-900 dark:text-white text-sm">
                      <span>Valor Líquido Final:</span>
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(item.netAmount)}
                      </span>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="netAmount" radius={[8, 8, 0, 0]}>
            {assets.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
