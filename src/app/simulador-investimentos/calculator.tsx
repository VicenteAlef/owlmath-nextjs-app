"use client";

import React, { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { CurrencyInput, NumberInput } from "@/components/ui/CurrencyInput";
import { InvestmentComparisonChart } from "@/components/charts/InvestmentComparisonChart";
import {
  calculateInvestments,
  InvestmentInput,
  getIncomeTaxRate,
} from "@/lib/math/investments";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import {
  Landmark,
  Award,
  TrendingUp,
  Sliders,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export function InvestmentSimulator() {
  const [initialAmount, setInitialAmount] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(1000);
  const [periodMonths, setPeriodMonths] = useState<number>(24);
  const [selicRate, setSelicRate] = useState<number>(10.75);
  const [cdbPercentCdi, setCdbPercentCdi] = useState<number>(110);
  const [lciPercentCdi, setLciPercentCdi] = useState<number>(90);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  const inputData: InvestmentInput = useMemo(
    () => ({
      initialAmount,
      monthlyContribution,
      periodMonths,
      selicRate,
      cdbPercentCdi,
      lciPercentCdi,
    }),
    [
      initialAmount,
      monthlyContribution,
      periodMonths,
      selicRate,
      cdbPercentCdi,
      lciPercentCdi,
    ]
  );

  const result = useMemo(() => calculateInvestments(inputData), [inputData]);
  const bestAsset = result.assets[0];
  const irRate = getIncomeTaxRate(periodMonths);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20">
          <Landmark className="w-3.5 h-3.5" />
          <span>Comparador de Renda Fixa Brasileira</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Simulador de <span className="text-gradient-emerald">Investimentos</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Compare o retorno líquido real entre Tesouro Selic, CDB, LCI, LCA e Poupança com cálculo automático de Imposto de Renda.
        </p>
      </div>

      {/* Main Grid: Inputs + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
              <Sliders className="w-5 h-5 text-emerald-500" />
              Dados do Investimento
            </h2>

            <CurrencyInput
              label="Aplicação Inicial"
              value={initialAmount}
              onChange={setInitialAmount}
              helperText="capital inicial"
            />

            <CurrencyInput
              label="Aporte Mensal"
              value={monthlyContribution}
              onChange={setMonthlyContribution}
              helperText="valor mensal adicional"
            />

            <NumberInput
              label="Prazo do Investimento"
              value={periodMonths}
              onChange={setPeriodMonths}
              suffix="Meses"
              min={1}
              max={120}
              step={1}
              helperText={`${(periodMonths / 12).toFixed(1)} anos (Alíquota IR: ${formatPercent(irRate * 100, 1)})`}
            />

            <NumberInput
              label="Taxa Selic Meta Atual"
              value={selicRate}
              onChange={setSelicRate}
              suffix="% a.a."
              min={1}
              max={30}
              step={0.25}
              helperText={`CDI estimado em ${(Math.max(0, selicRate - 0.1)).toFixed(2)}% a.a.`}
            />

            {/* Custom Benchmark Rates Toggle */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="w-full flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                <span>Ajustar % do CDI dos produtos</span>
                {showAdvanced ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showAdvanced && (
                <div className="space-y-4 pt-4 animate-in fade-in-50">
                  <NumberInput
                    label="Rentabilidade do CDB"
                    value={cdbPercentCdi}
                    onChange={setCdbPercentCdi}
                    suffix="% do CDI"
                    min={50}
                    max={200}
                    step={1}
                    helperText="Ex: 100%, 110%, 120%"
                  />
                  <NumberInput
                    label="Rentabilidade LCI / LCA"
                    value={lciPercentCdi}
                    onChange={setLciPercentCdi}
                    suffix="% do CDI"
                    min={50}
                    max={150}
                    step={1}
                    helperText="Isento de IR (Ex: 85%, 90%)"
                  />
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Results & Chart (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Winner Banner */}
          {bestAsset && (
            <GlassCard
              variant="highlight"
              className="p-5 border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-sky-500/5 to-transparent"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                    <Award className="w-3.5 h-3.5" />
                    Maior Retorno Líquido
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {bestAsset.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Lucro líquido de{" "}
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      +{formatCurrency(bestAsset.netProfit)}
                    </strong>{" "}
                    ({formatPercent((bestAsset.netProfit / result.totalInvested) * 100, 2)} sobre o total investido)
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400">Total Líquido Final</span>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(bestAsset.netAmount)}
                  </p>
                </div>
              </div>
            </GlassCard>
          )}

          {/* Asset Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.assets.map((asset) => (
              <GlassCard
                key={asset.id}
                className="p-4 flex flex-col justify-between space-y-3 hover:border-emerald-500/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    {asset.name}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {asset.badge}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Valor Bruto:</span>
                    <span>{formatCurrency(asset.grossAmount)}</span>
                  </div>

                  {asset.taxAmount > 0 ? (
                    <div className="flex justify-between text-xs text-rose-500 dark:text-rose-400">
                      <span>IR ({asset.taxRate}%):</span>
                      <span>-{formatCurrency(asset.taxAmount)}</span>
                    </div>
                  ) : (
                    <div className="flex justify-between text-xs text-emerald-600 dark:text-emerald-400">
                      <span>Imposto de Renda:</span>
                      <span className="font-semibold">Isento (0%)</span>
                    </div>
                  )}

                  {asset.otherFees > 0 && (
                    <div className="flex justify-between text-xs text-amber-500 dark:text-amber-400">
                      <span>Taxa B3 (0.20%):</span>
                      <span>-{formatCurrency(asset.otherFees)}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">
                      Líquido Final
                    </span>
                    <p className="text-base font-bold text-slate-900 dark:text-white">
                      {formatCurrency(asset.netAmount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">
                      Lucro Líquido
                    </span>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      +{formatCurrency(asset.netProfit)}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Comparison Chart */}
          <GlassCard className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              Comparativo de Valor Líquido no Vencimento
            </h3>
            <InvestmentComparisonChart
              assets={result.assets}
              totalInvested={result.totalInvested}
            />
          </GlassCard>
        </div>
      </div>

      {/* Educational Guide: Tabela Regressiva de IR */}
      <GlassCard className="p-8 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Como funciona a Tributação na Renda Fixa?
        </h2>
        <p>
          No Brasil, investimentos como Tesouro Direto e CDBs seguem a <strong>Tabela Regressiva de Imposto de Renda</strong>, onde quanto mais tempo seu dinheiro ficar investido, menor é a alíquota cobrada exclusivamente sobre os rendimentos:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800/60">
            <span className="text-xs text-slate-400">Até 180 dias</span>
            <p className="text-lg font-black text-rose-500">22,5%</p>
            <span className="text-[10px] text-slate-400">Até 6 meses</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800/60">
            <span className="text-xs text-slate-400">181 a 360 dias</span>
            <p className="text-lg font-black text-amber-500">20,0%</p>
            <span className="text-[10px] text-slate-400">6 a 12 meses</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800/60">
            <span className="text-xs text-slate-400">361 a 720 dias</span>
            <p className="text-lg font-black text-sky-500">17,5%</p>
            <span className="text-[10px] text-slate-400">1 a 2 anos</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800/60">
            <span className="text-xs text-slate-400">Acima de 720 dias</span>
            <p className="text-lg font-black text-emerald-500">15,0%</p>
            <span className="text-[10px] text-slate-400">Mais de 2 anos</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
          <strong>Atenção:</strong> As aplicações em <strong>LCI, LCA e Poupança</strong> são totalmente isentas de Imposto de Renda para pessoas físicas, o que torna uma LCI de 90% do CDI frequentemente mais vantajosa que um CDB de 100% do CDI em prazos curtos.
        </p>
      </GlassCard>
    </div>
  );
}
