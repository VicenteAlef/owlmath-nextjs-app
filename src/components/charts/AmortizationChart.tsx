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
import { FinancingInstallment } from "@/lib/math/financing";

interface Props {
  data: FinancingInstallment[];
}

export function AmortizationChart({ data }: Props) {
  if (!data || data.length === 0) return null;

  // Mostra até 60 pontos para manter a renderização super fluida
  const step = Math.max(1, Math.floor(data.length / 60));
  const sampledData = data.filter((_, idx) => idx % step === 0 || idx === data.length - 1);

  return (
    <div className="w-full h-80 sm:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={sampledData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0284c7" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#0284c7" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="colorInstallment" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-800"
          />
          <XAxis
            dataKey="month"
            tickFormatter={(val) => `Mês ${val}`}
            stroke="currentColor"
            className="text-xs text-slate-500 dark:text-slate-400"
          />
          <YAxis
            yAxisId="balance"
            tickFormatter={(val) => formatCompactCurrency(val)}
            stroke="currentColor"
            className="text-xs text-slate-500 dark:text-slate-400"
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const item = payload[0]?.payload as FinancingInstallment;
                if (!item) return null;

                return (
                  <div className="rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 border border-slate-200 dark:border-slate-800 shadow-xl text-xs space-y-1.5 min-w-[200px]">
                    <p className="font-bold text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-1">
                      Mês {label} de {data.length}
                    </p>
                    <div className="flex justify-between items-center text-purple-600 dark:text-purple-400">
                      <span>Valor da Parcela:</span>
                      <span className="font-semibold">{formatCurrency(item.installment)}</span>
                    </div>
                    <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                      <span>Amortização:</span>
                      <span className="font-semibold">{formatCurrency(item.amortization)}</span>
                    </div>
                    <div className="flex justify-between items-center text-amber-600 dark:text-amber-400">
                      <span>Juros da Parcela:</span>
                      <span className="font-semibold">{formatCurrency(item.interest)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-slate-200 dark:border-slate-800 font-bold text-sky-600 dark:text-sky-400">
                      <span>Saldo Devedor:</span>
                      <span>{formatCurrency(item.balance)}</span>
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
                value === "balance"
                  ? "Saldo Devedor"
                  : "Valor da Parcela";
              return (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {label}
                </span>
              );
            }}
          />
          <Area
            yAxisId="balance"
            type="monotone"
            dataKey="balance"
            stroke="#0284c7"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#colorBalance)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
