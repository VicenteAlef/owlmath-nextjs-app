"use client";

import React, { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { CurrencyInput, NumberInput } from "@/components/ui/CurrencyInput";
import { AmortizationChart } from "@/components/charts/AmortizationChart";
import {
  calculateFinancing,
  FinancingInput,
} from "@/lib/math/financing";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import {
  Home,
  Car,
  Layers,
  Sparkles,
  Calendar,
  ChevronDown,
  ChevronUp,
  Check,
} from "lucide-react";

export function FinancingCalculator() {
  const [propertyType, setPropertyType] = useState<"property" | "vehicle">("property");
  const [propertyValue, setPropertyValue] = useState<number>(350000);
  const [downPayment, setDownPayment] = useState<number>(70000);
  const [annualInterestRate, setAnnualInterestRate] = useState<number>(9.8);
  const [termYears, setTermYears] = useState<number>(30);
  const [system, setSystem] = useState<"SAC" | "PRICE">("SAC");
  const [showTable, setShowTable] = useState<boolean>(false);

  // Switch preset defaults when changing property type
  const handleTypeChange = (type: "property" | "vehicle") => {
    setPropertyType(type);
    if (type === "property") {
      setPropertyValue(350000);
      setDownPayment(70000);
      setAnnualInterestRate(9.8);
      setTermYears(30);
      setSystem("SAC");
    } else {
      setPropertyValue(80000);
      setDownPayment(20000);
      setAnnualInterestRate(15.5);
      setTermYears(5);
      setSystem("PRICE");
    }
  };

  const termMonths = termYears * 12;

  const inputData: FinancingInput = useMemo(
    () => ({
      propertyValue,
      downPayment,
      annualInterestRate,
      termMonths,
      system,
    }),
    [propertyValue, downPayment, annualInterestRate, termMonths, system]
  );

  const result = useMemo(() => calculateFinancing(inputData), [inputData]);

  // Compare SAC vs Price for quick comparison
  const sacResult = useMemo(
    () =>
      calculateFinancing({
        propertyValue,
        downPayment,
        annualInterestRate,
        termMonths,
        system: "SAC",
      }),
    [propertyValue, downPayment, annualInterestRate, termMonths]
  );

  const priceResult = useMemo(
    () =>
      calculateFinancing({
        propertyValue,
        downPayment,
        annualInterestRate,
        termMonths,
        system: "PRICE",
      }),
    [propertyValue, downPayment, annualInterestRate, termMonths]
  );

  const interestDifference = Math.abs(priceResult.totalInterest - sacResult.totalInterest);
  const downPaymentPercent = propertyValue > 0 ? (downPayment / propertyValue) * 100 : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold border border-sky-500/20">
          <Home className="w-3.5 h-3.5" />
          <span>Simulador de Crédito Imobiliário & Automotivo</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Simulador de <span className="text-gradient">Financiamento</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Compare a Tabela SAC com a Tabela Price e descubra exatamente o valor das parcelas e dos juros totais pagos.
        </p>
      </div>

      {/* Main Grid: Inputs + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 space-y-6">
            {/* Type selector (Imóvel vs Veículo) */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => handleTypeChange("property")}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  propertyType === "property"
                    ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Imóvel</span>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("vehicle")}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  propertyType === "vehicle"
                    ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Car className="w-4 h-4" />
                <span>Veículo</span>
              </button>
            </div>

            <CurrencyInput
              label={propertyType === "property" ? "Valor do Imóvel" : "Valor do Veículo"}
              value={propertyValue}
              onChange={setPropertyValue}
              helperText="valor total do bem"
            />

            <CurrencyInput
              label="Valor da Entrada"
              value={downPayment}
              onChange={setDownPayment}
              helperText={`${formatPercent(downPaymentPercent, 1)} do valor`}
            />

            {/* Sistema de Amortização (SAC vs PRICE) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                Sistema de Amortização
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSystem("SAC")}
                  className={`p-3.5 rounded-xl border text-left transition-all relative ${
                    system === "SAC"
                      ? "border-sky-500 bg-sky-500/10 dark:bg-sky-950/40"
                      : "border-slate-200 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-800/40 opacity-70 hover:opacity-100"
                  }`}
                >
                  {system === "SAC" && (
                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-sky-500 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                  <p className="font-bold text-xs text-slate-900 dark:text-white">
                    Tabela SAC
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Parcelas decrescentes (amortização constante)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSystem("PRICE")}
                  className={`p-3.5 rounded-xl border text-left transition-all relative ${
                    system === "PRICE"
                      ? "border-sky-500 bg-sky-500/10 dark:bg-sky-950/40"
                      : "border-slate-200 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-800/40 opacity-70 hover:opacity-100"
                  }`}
                >
                  {system === "PRICE" && (
                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-sky-500 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                  <p className="font-bold text-xs text-slate-900 dark:text-white">
                    Tabela Price
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Parcelas fixas durante todo o contrato
                  </p>
                </button>
              </div>
            </div>

            <NumberInput
              label="Taxa de Juros Anual"
              value={annualInterestRate}
              onChange={setAnnualInterestRate}
              suffix="% a.a."
              min={1}
              max={60}
              step={0.1}
              helperText="taxa nominal anual"
            />

            <NumberInput
              label="Prazo de Pagamento"
              value={termYears}
              onChange={setTermYears}
              suffix="Anos"
              min={1}
              max={propertyType === "property" ? 40 : 10}
              step={1}
              helperText={`${termMonths} meses`}
            />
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
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>{system === "SAC" ? "1ª Parcela (Maior)" : "Parcela Fixa"}</span>
              </div>
              <div className="mt-2">
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {formatCurrency(result.firstInstallment)}
                </p>
                {system === "SAC" && (
                  <p className="text-[11px] text-sky-600 dark:text-sky-400 font-medium mt-0.5">
                    Última parcela: {formatCurrency(result.lastInstallment)}
                  </p>
                )}
              </div>
            </GlassCard>

            <GlassCard className="p-4 sm:p-5 flex flex-col justify-between">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Valor Financiado</span>
              </div>
              <div className="mt-2">
                <p className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200">
                  {formatCurrency(result.financedAmount)}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Entrada: {formatCurrency(downPayment)}
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-4 sm:p-5 flex flex-col justify-between">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total de Juros Pagos</span>
              </div>
              <div className="mt-2">
                <p className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400">
                  {formatCurrency(result.totalInterest)}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Total pago: {formatCurrency(result.totalPaid)}
                </p>
              </div>
            </GlassCard>
          </div>

          {/* SAC vs Price Quick Comparative Banner */}
          <GlassCard className="p-4 bg-sky-50/50 dark:bg-sky-950/20 border-sky-500/20">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-xs space-y-0.5">
                <p className="font-bold text-slate-900 dark:text-white">
                  Comparativo SAC vs Price:
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  A Tabela SAC gera uma economia estimada de{" "}
                  <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                    {formatCurrency(interestDifference)}
                  </strong>{" "}
                  em juros totais em relação à Tabela Price para este mesmo prazo e taxa.
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Interactive Amortization Chart */}
          <GlassCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-sky-500" />
                Evolução do Saldo Devedor ({system})
              </h3>
            </div>
            <AmortizationChart data={result.schedule} />
          </GlassCard>
        </div>
      </div>

      {/* Detailed Installment Table (Collapsible) */}
      <GlassCard className="p-6 space-y-4">
        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-900 dark:text-white"
        >
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-500" />
            Cronograma Completo de Parcelas ({result.schedule.length} meses)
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
                  <th className="py-3 px-4">Amortização</th>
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
                      {formatCurrency(row.amortization)}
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

      {/* Educational Information */}
      <GlassCard className="p-8 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Qual a diferença entre Tabela SAC e Tabela Price?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 p-5 rounded-2xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Tabela SAC (Sistema de Amortização Constante)
            </h3>
            <p className="text-xs">
              No SAC, o valor que você abate da dívida todo mês é constante. Como o saldo devedor diminui mais rápido no início, os juros diminuem a cada mês, fazendo com que as <strong>parcelas comecem mais altas e fiquem cada vez mais baratas</strong> ao longo do tempo. É o modelo mais econômico em juros totais.
            </p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Tabela Price (Sistema Francês)
            </h3>
            <p className="text-xs">
              Na Tabela Price, <strong>todas as parcelas têm exatamente o mesmo valor</strong> do início ao fim. No começo, a maior parte da parcela é composta por juros, e a amortização é pequena. É muito comum em financiamentos de automóveis e empréstimos pessoais por previsibilidade orçamentária.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
