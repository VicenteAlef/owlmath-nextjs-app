"use client";

import React, { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { CurrencyInput, NumberInput } from "@/components/ui/CurrencyInput";
import { CompoundInterestChart } from "@/components/charts/CompoundInterestChart";
import {
  calculateCompoundInterest,
  CompoundInterestInput,
} from "@/lib/math/compound-interest";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import {
  TrendingUp,
  Coins,
  PiggyBank,
  Sparkles,
  Calendar,
  Layers,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export function CompoundInterestCalculator() {
  const [initialAmount, setInitialAmount] = useState<number>(5000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [interestRate, setInterestRate] = useState<number>(10.5);
  const [rateType, setRateType] = useState<"annual" | "monthly">("annual");
  const [period, setPeriod] = useState<number>(10);
  const [periodType, setPeriodType] = useState<"years" | "months">("years");
  const [showTable, setShowTable] = useState<boolean>(false);

  const inputData: CompoundInterestInput = useMemo(
    () => ({
      initialAmount,
      monthlyContribution,
      interestRate,
      rateType,
      period,
      periodType,
    }),
    [
      initialAmount,
      monthlyContribution,
      interestRate,
      rateType,
      period,
      periodType,
    ]
  );

  const result = useMemo(() => calculateCompoundInterest(inputData), [inputData]);

  const interestPercentageOfTotal = useMemo(() => {
    if (result.finalBalance <= 0) return 0;
    return (result.totalInterest / result.finalBalance) * 100;
  }, [result]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold border border-sky-500/20">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Matemática dos Juros Compostos</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Calculadora de <span className="text-gradient">Juros Compostos</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Descubra o poder do tempo e dos aportes constantes. Projete a evolução do seu patrimônio com gráficos interativos.
        </p>
      </div>

      {/* Main Grid: Inputs + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
              <Layers className="w-5 h-5 text-sky-500" />
              Parâmetros da Simulação
            </h2>

            <CurrencyInput
              label="Valor Inicial"
              value={initialAmount}
              onChange={setInitialAmount}
              helperText="quantia inicial"
            />

            <CurrencyInput
              label="Aporte Mensal"
              value={monthlyContribution}
              onChange={setMonthlyContribution}
              helperText="investimento todo mês"
            />

            {/* Interest Rate with Toggle */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  Taxa de Juros
                </span>
                <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setRateType("annual")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                      rateType === "annual"
                        ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Anual (% a.a.)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRateType("monthly")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                      rateType === "monthly"
                        ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Mensal (% a.m.)
                  </button>
                </div>
              </div>
              <NumberInput
                label=""
                value={interestRate}
                onChange={setInterestRate}
                suffix={rateType === "annual" ? "% a.a." : "% a.m."}
                min={0}
                max={200}
                step={0.1}
              />
            </div>

            {/* Period with Toggle */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  Período
                </span>
                <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setPeriodType("years")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                      periodType === "years"
                        ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Anos
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriodType("months")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                      periodType === "months"
                        ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Meses
                  </button>
                </div>
              </div>
              <NumberInput
                label=""
                value={period}
                onChange={setPeriod}
                suffix={periodType === "years" ? "Anos" : "Meses"}
                min={1}
                max={periodType === "years" ? 50 : 600}
                step={1}
              />
            </div>
          </GlassCard>
        </div>

        {/* Results & Chart (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 3 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <GlassCard
              variant="highlight"
              className="p-4 sm:p-5 flex flex-col justify-between border-sky-500/30"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total Acumulado</span>
                <Sparkles className="w-4 h-4 text-sky-500" />
              </div>
              <div className="mt-2">
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {formatCurrency(result.finalBalance)}
                </p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                  Patrimônio projetado
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total Investido</span>
                <PiggyBank className="w-4 h-4 text-sky-500" />
              </div>
              <div className="mt-2">
                <p className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200">
                  {formatCurrency(result.totalInvested)}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Do seu próprio bolso
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total em Juros</span>
                <Coins className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="mt-2">
                <p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  +{formatCurrency(result.totalInterest)}
                </p>
                <p className="text-[11px] text-emerald-600/80 dark:text-emerald-400/80 font-medium mt-0.5">
                  {formatPercent(interestPercentageOfTotal, 1)} do montante
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Interactive Chart */}
          <GlassCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-sky-500" />
                Evolução Patrimonial no Tempo
              </h3>
            </div>
            <CompoundInterestChart data={result.yearlyBreakdown} />
          </GlassCard>
        </div>
      </div>

      {/* Detailed Evolution Table (Collapsible) */}
      <GlassCard className="p-6 space-y-4">
        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-900 dark:text-white"
        >
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-500" />
            Tabela Detalhada Ano a Ano ({result.yearlyBreakdown.length} anos projetados)
          </span>
          {showTable ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {showTable && (
          <div className="overflow-x-auto pt-3">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-slate-800/60 rounded-xl">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Ano</th>
                  <th className="py-3 px-4">Total Aportado</th>
                  <th className="py-3 px-4">Juros no Ano</th>
                  <th className="py-3 px-4">Juros Acumulados</th>
                  <th className="py-3 px-4 rounded-r-xl">Saldo Final</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                {result.yearlyBreakdown.map((row) => (
                  <tr
                    key={row.year}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">
                      Ano {row.year}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      {formatCurrency(row.totalInvested)}
                    </td>
                    <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">
                      +{formatCurrency(row.interestInYear)}
                    </td>
                    <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(row.totalInterest)}
                    </td>
                    <td className="py-3 px-4 font-bold text-sky-600 dark:text-sky-400">
                      {formatCurrency(row.totalBalance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Educational & SEO Content Section */}
      <GlassCard className="p-8 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Como funcionam os Juros Compostos?
        </h2>
        <p>
          Os juros compostos são frequentemente chamados de &ldquo;juros sobre juros&rdquo;. Ao contrário dos juros simples, onde o rendimento incide apenas sobre o valor inicial, nos juros compostos a rentabilidade de cada período é incorporada ao saldo, gerando ainda mais rendimentos nos meses subsequentes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-4 rounded-xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60">
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
              Fórmula Matemática:
            </h3>
            <p className="font-mono text-xs bg-white/80 dark:bg-slate-900/80 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-sky-600 dark:text-sky-400 mb-2">
              FV = PV × (1 + i)ⁿ + PMT × [((1 + i)ⁿ - 1) / i]
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Onde <strong>PV</strong> é o valor presente (inicial), <strong>PMT</strong> é o aporte periódico, <strong>i</strong> é a taxa periódica e <strong>n</strong> é o número total de períodos.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60">
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
              Dica de Ouro para Investir:
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              O fator mais determinante na acumulação de riqueza não é apenas uma taxa astronômica, mas sim a <strong>constância nos aportes</strong> e a <strong>quantidade de tempo</strong> em que o capital permanece investido.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
