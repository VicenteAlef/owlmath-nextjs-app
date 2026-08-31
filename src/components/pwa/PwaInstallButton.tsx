"use client";

import { useState } from "react";
import { usePwaInstall } from "./usePwaInstall";
import { PwaInstallModal } from "./PwaInstallModal";
import { Download, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";

interface PwaInstallButtonProps {
  variant?: "header" | "hero" | "card" | "menu";
  className?: string;
}

export function PwaInstallButton({
  variant = "header",
  className,
}: PwaInstallButtonProps) {
  const { canInstall, isInstalled, promptInstall } = usePwaInstall();
  const [modalOpen, setModalOpen] = useState(false);

  const handleInstallClick = async () => {
    if (canInstall) {
      const installed = await promptInstall();
      if (installed) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.2 },
        });
        return;
      }
    }
    // Se não puder disparar o prompt nativo (ex: iOS Safari ou desktop sem prompt), abre modal de instruções
    setModalOpen(true);
  };

  if (isInstalled) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20",
          variant === "menu" && "w-full justify-center py-3",
          className
        )}
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Aplicativo Instalado</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleInstallClick}
        className={cn(
          "relative group flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95",
          variant === "header" &&
            "px-3 py-2 text-xs md:text-sm bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-sky-500/20 hover:shadow-sky-500/35",
          variant === "hero" &&
            "px-6 py-3.5 text-sm bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40",
          variant === "card" &&
            "px-4 py-2.5 text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100",
          variant === "menu" &&
            "w-full py-3 px-4 text-sm bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-lg shadow-sky-500/25",
          className
        )}
        title="Instalar Owlmath no seu dispositivo"
      >
        <span className="absolute top-2 right-3 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
        </span>
        <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
        <span>Instalar Aplicativo (PWA)</span>
      </button>

      <PwaInstallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
