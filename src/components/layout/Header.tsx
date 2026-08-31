"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "../theme/ThemeToggle";
import { PwaInstallButton } from "../pwa/PwaInstallButton";
import {
  Home,
  TrendingUp,
  Landmark,
  BadgePercent,
  Coins,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    name: "Juros Compostos",
    href: "/calculadora-juros-compostos",
    icon: TrendingUp,
  },
  {
    name: "Financiamento",
    href: "/simulador-financiamento",
    icon: Home,
  },
  {
    name: "Investimentos",
    href: "/simulador-investimentos",
    icon: Landmark,
  },
  {
    name: "Empréstimos",
    href: "/simulador-emprestimo",
    icon: BadgePercent,
  },
  {
    name: "Câmbio",
    href: "/conversor-moedas",
    icon: Coins,
  },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-md group-hover:scale-105 transition-transform bg-slate-900 dark:bg-slate-950 flex items-center justify-center border border-white/10">
            <Image
              src="/logoinvert.png"
              alt="Owlmath Logo"
              width={40}
              height={40}
              className="object-contain dark:block hidden"
              priority
            />
            <Image
              src="/logo.png"
              alt="Owlmath Logo"
              width={40}
              height={40}
              className="object-contain dark:hidden block invert"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
              Owl<span className="text-sky-500">math</span>
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 dark:text-slate-400">
              Finanças Inteligentes
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-100/60 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/60 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200",
                  isActive
                    ? "bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm shadow-black/5"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/50"
                )}
              >
                <Icon className={cn("w-3.5 h-3.5", isActive ? "text-sky-500" : "text-slate-400")} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Desktop Only PWA Button (Hidden on Mobile) */}
          <div className="hidden md:flex items-center">
            <PwaInstallButton variant="header" />
          </div>

          <ThemeToggle />

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/60 dark:hover:bg-slate-700/60 border border-slate-200/60 dark:border-slate-700/50 text-slate-700 dark:text-slate-200 transition-transform active:scale-95"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200/60 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl px-4 py-4 space-y-3 shadow-2xl animate-in slide-in-from-top-2">
          <div className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                    isActive
                      ? "bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border border-sky-200/50 dark:border-sky-800/50"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive ? "text-sky-500" : "text-slate-400")} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* PWA Button inside mobile menu */}
          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/80">
            <PwaInstallButton
              variant="menu"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
