"use client";

import React, { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { CurrencyInput, NumberInput } from "@/components/ui/CurrencyInput";
import {
  calculateLoan,
  LoanInput,
} from "@/lib/math/loan";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import {
  BadgePercent,
  Layers,
  Calendar,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(15000);
  const [monthlyInterestRate, setMonthlyInterestRate] = useState<number>(2.2);
  const [termMonths, setTermMonths] = useState<number>(24);
  const [administrativeFee, setAdministrativeFee] = useState<number>(0);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [showTable, setShowTable] = useState<boolean>(false);

  const inputData: LoanInput = useMemo(
    () => ({
      loanAmount,
      monthlyInterestRate,
      termMonths,
      administrativeFee,
      iofRate: 1.5,
    }),
    [loanAmount, monthlyInterestRate, termMonths, administrativeFee]
  );

  const result = useMemo(() => calculateLoan(inputData), [inputData]);
  const interestRatio = result.requestedAmount > 0 ? (result.totalInterest / result.requestedAmount) * 100 : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold border border-sky-500/20">
          <BadgePercent className="w-3.5 h-3.5" />
          <span>Simulador de Empréstimo & Custo Efetivo Total</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Simulador de <span className="text-gradient">Empréstimo</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Calcule as parcelas mensais, o custo dos juros e o CET (Custo Efetivo Total) para não ter surpresas na contratação.
        </p>
      </div>

      {/* Main Grid: Inputs + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
              <Layers className="w-5 h-5 text-sky-500" />
              Dados do Empréstimo
            </h2>

            <CurrencyInput
              label="Valor Desejado"
              value={loanAmount}
              onChange={setLoanAmount}
              helperText="quantia a ser solicitada"
            />

            <NumberInput
              label="Taxa de Juros Mensal"
              value={monthlyInterestRate}
              onChange={setMonthlyInterestRate}
              suffix="% a.m."
              min={0.1}
              max={30}
              step={0.1}
              helperText={`Aprox. ${formatPercent((Math.pow(1 + monthlyInterestRate / 100, 12) - 1) * 100, 1)} ao ano`}
            />

            <NumberInput
              label="Prazo de Pagamento"
              value={termMonths}
              onChange={setTermMonths}
              suffix="Meses"
              min={1}
              max={120}
              step={1}
              helperText={`${(termMonths / 12).toFixed(1)} anos`}
            />

            {/* Configurações extras de tarifas (TAC) */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="w-full flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                <span>Tarifas e taxas adicionais (Opcional)</span>
                {showAdvanced ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showAdvanced && (
                <div className="space-y-4 pt-4 animate-in fade-in-50">
                  <CurrencyInput
                    label="Tarifa de Cadastro / Abertura (TAC)"
                    value={administrativeFee}
                    onChange={setAdministrativeFee}
                    helperText="Custo administrativo inicial"
                  />
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Results & KPI (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 3 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <GlassCard
              variant="highlight"
              className="p-4 sm:p-5 flex flex-col justify-between border-sky-500/30"
            >
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Parcela Mensal</span>
              </div>
              <div className="mt-2">
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {formatCurrency(result.monthlyInstallment)}
                </p>
                <p className="text-[11px] text-sky-600 dark:text-sky-400 font-medium mt-0.5">
                  em {termMonths}x mensais
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-4 sm:p-5 flex flex-col justify-between">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total a Pagar</span>
              </div>
              <div className="mt-2">
                <p className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200">
                  {formatCurrency(result.totalPaid)}
                </p>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-0.5">
                  Juros: {formatCurrency(result.totalInterest)}
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-4 sm:p-5 flex flex-col justify-between">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>CET Estimado (a.a.)</span>
              </div>
              <div className="mt-2">
                <p className="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400">
                  {formatPercent(result.cetAnnual, 2)}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Custo Efetivo Total
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Detailed Cost Breakdown Card */}
          <GlassCard className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Detalhamento do Custo do Empréstimo
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-400">
                  Valor solicitado liberado:
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatCurrency(result.requestedAmount)}
                </span>
              </div>

              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-400">
                  Total pago apenas em juros:
                </span>
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  +{formatCurrency(result.totalInterest)} ({formatPercent(interestRatio, 1)} do valor)
                </span>
              </div>

              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-400">
                  Taxas e impostos estimados (IOF/Tarifas):
                </span>
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {formatCurrency(result.totalFees)}
                </span>
              </div>

              <div className="flex justify-between py-2 font-bold text-sm text-slate-900 dark:text-white">
                <span>Custo Total Final da Operação:</span>
                <span className="text-sky-600 dark:text-sky-400">
                  {formatCurrency(result.totalPaid)}
                </span>
              </div>
            </div>

            {/* Visual ratio bar */}
            <div className="pt-2 space-y-1.5">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Principal (Quitado)</span>
                <span>Juros e Tarifas</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                <div
                  className="bg-sky-500 h-full transition-all duration-500"
                  style={{
                    width: `${result.totalPaid > 0 ? (result.requestedAmount / result.totalPaid) * 100 : 50}%`,
                  }}
                />
                <div
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{
                    width: `${result.totalPaid > 0 ? ((result.totalInterest + result.totalFees) / result.totalPaid) * 100 : 50}%`,
                  }}
                />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Detailed Schedule Table */}
      <GlassCard className="p-6 space-y-4">
        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-900 dark:text-white"
        >
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-500" />
            Cronograma Mês a Mês ({result.schedule.length} parcelas)
          </span>
          {showTable ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {showTable && (
          <div className="overflow-x-auto pt-3 max-h-96 overflow-y-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-slate-800/60 sticky top-0 backdrop-blur-md">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Mês</th>
                  <th className="py-3 px-4">Parcela</th>
                  <th className="py-3 px-4">Principal</th>
                  <th className="py-3 px-4">Juros</th>
                  <th className="py-3 px-4 rounded-r-xl">Saldo Devedor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                {result.schedule.map((row) => (
                  <tr
                    key={row.month}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-2.5 px-4 font-bold text-slate-800 dark:text-slate-200">
                      Mês {row.month}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-purple-600 dark:text-purple-400">
                      {formatCurrency(row.installment)}
                    </td>
                    <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(row.principal)}
                    </td>
                    <td className="py-2.5 px-4 text-amber-600 dark:text-amber-400">
                      {formatCurrency(row.interest)}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                      {formatCurrency(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Educational Guide: O que é o CET */}
      <GlassCard className="p-8 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-sky-500" />
          O que é o CET (Custo Efetivo Total)?
        </h2>
        <p>
          O <strong>Custo Efetivo Total (CET)</strong> é a taxa percentual que representa a soma de todos os custos, encargos, tributos (como o IOF), tarifas bancárias e seguros embutidos em uma operação de crédito ou empréstimo.
        </p>
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-300">
          <strong>Dica Importante:</strong> Nunca compare apenas a taxa de juros nominal anunciada pelo banco. Sempre exija a informação do CET anual antes de assinar o contrato, pois tarifas administrativas podem dobrar o custo real de parcelas aparentemente baixas.
        </div>
      </GlassCard>
    </div>
  );
}
