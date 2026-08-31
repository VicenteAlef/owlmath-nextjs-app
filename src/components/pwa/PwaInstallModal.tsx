"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GlassCard } from "@/components/ui/GlassCard";
import { X, Smartphone, Monitor, Apple, CheckCircle2, Share, PlusSquare, MoreVertical } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function PwaInstallModal({ isOpen, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<"ios" | "android" | "desktop">("ios");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in-50">
      <div className="relative w-full max-w-md">
        <GlassCard className="p-6 space-y-6 shadow-2xl border-sky-500/30">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center border border-white/10 shrink-0">
                <Image
                  src="/logoinvert.png"
                  alt="Owlmath Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Instalar Owlmath
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Acesso rápido e offline no seu dispositivo
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Platform Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-bold">
            <button
              onClick={() => setActiveTab("ios")}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all ${
                activeTab === "ios"
                  ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Apple className="w-4 h-4" />
              <span>iPhone/iPad</span>
            </button>
            <button
              onClick={() => setActiveTab("android")}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all ${
                activeTab === "android"
                  ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Android</span>
            </button>
            <button
              onClick={() => setActiveTab("desktop")}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all ${
                activeTab === "desktop"
                  ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>PC / Mac</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
            {activeTab === "ios" && (
              <div className="space-y-3 animate-in fade-in-50">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      Toque no botão Compartilhar <Share className="w-3.5 h-3.5 text-sky-500" />
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Na barra inferior do seu navegador Safari no iOS.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      Selecione &quot;Adicionar à Tela de Início&quot; <PlusSquare className="w-3.5 h-3.5 text-sky-500" />
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Role o menu de opções para baixo até encontrar esta opção.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 font-bold flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Toque em &quot;Adicionar&quot; no canto superior direito
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      O ícone do Owlmath aparecerá na tela inicial como um app nativo.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "android" && (
              <div className="space-y-3 animate-in fade-in-50">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      Toque no menu do Chrome <MoreVertical className="w-3.5 h-3.5 text-sky-500" />
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Os três pontinhos no canto superior direito da tela.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Toque em &quot;Instalar aplicativo&quot; ou &quot;Adicionar à tela inicial&quot;
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Confirme a instalação quando solicitado.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "desktop" && (
              <div className="space-y-3 animate-in fade-in-50">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Ícone de Instalação na Barra de Endereços
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      No Google Chrome, Edge ou Brave, clique no ícone de instalação (computador com seta para baixo) no lado direito da barra de URLs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 font-bold flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Clique em &quot;Instalar&quot;
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      O Owlmath abrirá em sua própria janela independente sem barras de navegação.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs transition-colors"
            >
              Entendi
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
