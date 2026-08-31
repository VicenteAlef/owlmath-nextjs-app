import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glow" | "subtle" | "highlight";
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  className,
  variant = "default",
  hoverEffect = false,
  ...props
}: GlassCardProps) {
  const variantStyles = {
    default:
      "bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 shadow-xl shadow-slate-900/5 dark:shadow-black/40",
    glow: "bg-white/90 dark:bg-slate-900/70 backdrop-blur-2xl border border-sky-500/30 dark:border-sky-500/30 shadow-2xl shadow-sky-500/10",
    subtle:
      "bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50",
    highlight:
      "bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-transparent backdrop-blur-xl border border-sky-500/30 dark:border-sky-400/20",
  };

  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300",
        variantStyles[variant],
        hoverEffect &&
          "hover:-translate-y-1 hover:shadow-2xl hover:border-sky-400/40 dark:hover:border-sky-500/40",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
