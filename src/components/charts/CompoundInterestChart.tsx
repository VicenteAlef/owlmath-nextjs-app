"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { formatCompactCurrency, formatCurrency } from "@/lib/formatters";
import { CompoundInterestYearlyData } from "@/lib/math/compound-interest";

interface Props {
  data: CompoundInterestYearlyData[];
}

export function CompoundInterestChart({ data }: Props) {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-80 sm:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#0284c7" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-800"
          />
          <XAxis
            dataKey="year"
            tickFormatter={(val) => `Ano ${val}`}
            stroke="currentColor"
            className="text-xs text-slate-500 dark:text-slate-400"
          />
          <YAxis
            tickFormatter={(val) => formatCompactCurrency(val)}
            stroke="currentColor"
            className="text-xs text-slate-500 dark:text-slate-400"
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const invested = payload.find((p) => p.dataKey === "totalInvested")?.value as number;
                const interest = payload.find((p) => p.dataKey === "totalInterest")?.value as number;
                const total = (invested || 0) + (interest || 0);

                return (
                  <div className="rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 border border-slate-200 dark:border-slate-800 shadow-xl text-xs space-y-1.5 min-w-[190px]">
                    <p className="font-bold text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-1">
                      Final do Ano {label}
                    </p>
                    <div className="flex justify-between items-center text-sky-600 dark:text-sky-400">
                      <span>Total Investido:</span>
                      <span className="font-semibold">{formatCurrency(invested || 0)}</span>
                    </div>
                    <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                      <span>Total em Juros:</span>
                      <span className="font-semibold">{formatCurrency(interest || 0)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-slate-200 dark:border-slate-800 font-bold text-slate-900 dark:text-white text-sm">
                      <span>Patrimônio Total:</span>
                      <span>{formatCurrency(total)}</span>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            formatter={(value) => {
              const label =
                value === "totalInvested"
                  ? "Total Aportado"
                  : "Rendimento dos Juros";
              return (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {label}
                </span>
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="totalInvested"
            stackId="1"
            stroke="#0284c7"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorInvested)"
          />
          <Area
            type="monotone"
            dataKey="totalInterest"
            stackId="1"
            stroke="#10b981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorInterest)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
