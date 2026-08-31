"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  helperText?: string;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  prefix = "R$",
  suffix,
  helperText,
  min = 0,
  max,
  className,
}: CurrencyInputProps) {
  const displayValue =
    value === 0 || isNaN(value)
      ? "0,00"
      : value.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    const numeric = Number(raw) / 100;

    if (max !== undefined && numeric > max) return;
    if (numeric < min) return;

    onChange(numeric);
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex justify-between">
        <span>{label}</span>
        {helperText && (
          <span className="text-[11px] font-normal text-slate-400 dark:text-slate-500 lowercase">
            {helperText}
          </span>
        )}
      </label>

      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3.5 text-sm font-semibold text-slate-400 dark:text-slate-500 pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          className={cn(
            "w-full h-12 rounded-xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-slate-900 dark:text-slate-100 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all shadow-inner",
            prefix ? "pl-11" : "pl-4",
            suffix ? "pr-12" : "pr-4"
          )}
        />
        {suffix && (
          <span className="absolute right-3.5 text-xs font-medium text-slate-400 dark:text-slate-500 pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  helperText?: string;
  className?: string;
}

export function NumberInput({
  label,
  value,
  onChange,
  suffix,
  min = 0,
  max = 100,
  step = 0.1,
  helperText,
  className,
}: NumberInputProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex justify-between">
        <span>{label}</span>
        {helperText && (
          <span className="text-[11px] font-normal text-slate-400 dark:text-slate-500 lowercase">
            {helperText}
          </span>
        )}
      </label>

      <div className="relative flex items-center">
        <input
          type="number"
          step={step}
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            onChange(isNaN(val) ? 0 : val);
          }}
          className={cn(
            "w-full h-12 rounded-xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-slate-900 dark:text-slate-100 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all shadow-inner px-4",
            suffix ? "pr-12" : "pr-4"
          )}
        />
        {suffix && (
          <span className="absolute right-3.5 text-xs font-medium text-slate-400 dark:text-slate-500 pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
