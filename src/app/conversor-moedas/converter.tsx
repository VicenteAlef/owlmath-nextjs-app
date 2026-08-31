"use client";

import React, { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  CurrencyInfo,
  DEFAULT_CURRENCIES,
  convertCurrency,
  fetchLiveExchangeRates,
} from "@/lib/math/currencies";
import { formatNumber, formatPercent } from "@/lib/formatters";
import {
  ArrowLeftRight,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Globe2,
  DollarSign,
  Info,
  Clock,
} from "lucide-react";

interface Props {
  initialRates: Record<string, CurrencyInfo>;
}

export function CurrencyConverter({ initialRates }: Props) {
  const [rates, setRates] = useState<Record<string, CurrencyInfo>>(
    initialRates || DEFAULT_CURRENCIES
  );
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("BRL");
  const [amount, setAmount] = useState<number>(100);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>("Agora mesmo");

  const currencyList = useMemo(() => Object.values(rates), [rates]);

  const convertedValue = useMemo(
    () => convertCurrency(amount, fromCurrency, toCurrency, rates),
    [amount, fromCurrency, toCurrency, rates]
  );

  const unitRate = useMemo(
    () => convertCurrency(1, fromCurrency, toCurrency, rates),
    [fromCurrency, toCurrency, rates]
  );

  const reverseUnitRate = useMemo(
    () => convertCurrency(1, toCurrency, fromCurrency, rates),
    [fromCurrency, toCurrency, rates]
  );

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const live = await fetchLiveExchangeRates();
      setRates(live);
      setLastRefreshedAt(
        new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  const fromInfo = rates[fromCurrency] || DEFAULT_CURRENCIES[fromCurrency];
  const toInfo = rates[toCurrency] || DEFAULT_CURRENCIES[toCurrency];

  const presets = [1, 5, 10, 50, 100, 500, 1000, 5000];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold border border-sky-500/20">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Cotações Globais em Tempo Real</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Conversor de <span className="text-gradient">Moedas</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Converta Dólar, Euro, Real, Libra, Iene e Criptomoedas com dados de mercado atualizados.
        </p>
      </div>

      {/* Main Converter Card */}
      <div className="max-w-3xl mx-auto space-y-6">
        <GlassCard variant="highlight" className="p-6 sm:p-8 space-y-6">
          {/* Top Bar with Refresh button & Timestamp */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800 pb-3">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-sky-500" />
              Atualizado: {lastRefreshedAt}
            </span>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>Atualizar Cotações</span>
            </button>
          </div>

          {/* Dual Currency Input Grid */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* FROM COLUMN (5 cols) */}
            <div className="md:col-span-5 space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Você envia
              </label>
              <div className="rounded-2xl bg-white dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-3 space-y-3 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-extrabold text-sm py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none cursor-pointer"
                  >
                    {currencyList.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code} - {c.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-xs font-bold text-slate-400">
                    {fromInfo.symbol}
                  </span>
                </div>

                <input
                  type="number"
                  min={0}
                  step="any"
                  value={amount === 0 ? "" : amount}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setAmount(isNaN(v) ? 0 : v);
                  }}
                  placeholder="0,00"
                  className="w-full text-2xl font-black bg-transparent text-slate-900 dark:text-white focus:outline-none placeholder-slate-400"
                />
              </div>
            </div>

            {/* SWAP BUTTON (1 col) */}
            <div className="md:col-span-1 flex justify-center py-2 md:py-0">
              <button
                type="button"
                onClick={handleSwap}
                className="p-3 rounded-full bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/30 hover:scale-110 active:scale-95 transition-all"
                title="Inverter moedas"
              >
                <ArrowLeftRight className="w-4 h-4 rotate-90 md:rotate-0" />
              </button>
            </div>

            {/* TO COLUMN (5 cols) */}
            <div className="md:col-span-5 space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Você recebe (Estimado)
              </label>
              <div className="rounded-2xl bg-white dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-3 space-y-3 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-extrabold text-sm py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none cursor-pointer"
                  >
                    {currencyList.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code} - {c.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-xs font-bold text-slate-400">
                    {toInfo.symbol}
                  </span>
                </div>

                <div className="w-full text-2xl font-black text-emerald-600 dark:text-emerald-400 truncate">
                  {formatNumber(
                    convertedValue,
                    toCurrency === "BTC" || toCurrency === "ETH" ? 6 : 2
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Exchange Rate Badge Summary */}
          <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5 text-center sm:text-left">
              <p className="font-bold text-slate-900 dark:text-white">
                Taxa de Câmbio Atual:
              </p>
              <p className="text-slate-600 dark:text-slate-400 font-medium">
                1 {fromInfo.code} ={" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  {formatNumber(unitRate, fromInfo.code === "BTC" ? 2 : 4)} {toInfo.code}
                </span>{" "}
                (1 {toInfo.code} = {formatNumber(reverseUnitRate, 4)} {fromInfo.code})
              </p>
            </div>

            {fromInfo.variation24h !== undefined && fromInfo.code !== "BRL" && (
              <div
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-bold text-xs ${
                  fromInfo.variation24h >= 0
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                }`}
              >
                {fromInfo.variation24h >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                <span>
                  {fromInfo.variation24h >= 0 ? "+" : ""}
                  {formatPercent(fromInfo.variation24h, 2)} hoje
                </span>
              </div>
            )}
          </div>

          {/* Fast Preset Conversion Chips */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Valores Rápidos:
            </span>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAmount(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    amount === p
                      ? "bg-sky-500 text-white shadow-md shadow-sky-500/25"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {fromInfo.symbol} {formatNumber(p, 0)}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Live Top Currencies Rate Table */}
        <GlassCard className="p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
            <DollarSign className="w-5 h-5 text-sky-500" />
            Cotação das Principais Moedas em Relação ao Real (BRL)
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-slate-800/60 rounded-xl">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Moeda</th>
                  <th className="py-3 px-4">Valor em BRL</th>
                  <th className="py-3 px-4">Variação 24h</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                {currencyList
                  .filter((c) => c.code !== "BRL")
                  .map((c) => (
                    <tr
                      key={c.code}
                      className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                        <span className="text-base">{c.flag}</span>
                        <span>
                          {c.name} ({c.code})
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                        R$ {formatNumber(c.rateToBrl, c.code === "BTC" || c.code === "ETH" ? 2 : 4)}
                      </td>
                      <td className="py-3 px-4">
                        {c.variation24h !== undefined ? (
                          <span
                            className={`font-semibold ${
                              c.variation24h >= 0
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400"
                            }`}
                          >
                            {c.variation24h >= 0 ? "+" : ""}
                            {formatPercent(c.variation24h, 2)}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setFromCurrency(c.code);
                            setToCurrency("BRL");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="px-2.5 py-1 rounded-md bg-sky-500/10 hover:bg-sky-500 text-sky-600 hover:text-white dark:text-sky-400 text-[11px] font-bold transition-all"
                        >
                          Converter
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Educational Info: Commercial vs Tourism Dollar */}
        <GlassCard className="p-8 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Info className="w-5 h-5 text-sky-500" />
            Entenda as Cotações de Câmbio
          </h2>
          <p>
            As cotações exibidas são baseadas no <strong>Câmbio Comercial</strong> de mercado internacional. Ao viajar ou realizar compras internacionais no cartão de crédito, considere:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                Dólar Comercial vs Turismo
              </h3>
              <p className="text-xs">
                O Dólar Turismo costuma ser de 2% a 6% mais caro devido aos custos operacionais e margem das casas de câmbio (Spread Cambial).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                Imposto sobre Operações (IOF)
              </h3>
              <p className="text-xs">
                Contas globais (ex: Wise/Nomad) costumam ter IOF de 1,1%, enquanto cartões de crédito convencionais emitidos no Brasil cobram 4,38% de IOF sobre compras no exterior.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
