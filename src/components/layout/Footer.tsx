import Link from "next/link";
import Image from "next/image";
import {
  TrendingUp,
  Home,
  Landmark,
  BadgePercent,
  Coins,
  ShieldCheck,
  Zap,
  Lock,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/60 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/60 backdrop-blur-xl mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Coluna 1: Marca & Missão */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-slate-950 flex items-center justify-center border border-white/10 overflow-hidden">
                <Image
                  src="/logoinvert.png"
                  alt="Owlmath Logo"
                  width={36}
                  height={36}
                  className="object-contain dark:block hidden"
                />
                <Image
                  src="/logo.png"
                  alt="Owlmath Logo"
                  width={36}
                  height={36}
                  className="object-contain dark:hidden block invert"
                />
              </div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                Owl<span className="text-sky-500">math</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Capacitando decisões financeiras inteligentes com precisão matemática,
              simulações transparentes e ferramentas gratuitas de alta performance.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-2">
              <span className="inline-flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-500" />
                100% Privado
              </span>
              <span className="inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                Instantâneo
              </span>
            </div>
          </div>

          {/* Coluna 2: Ferramentas */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Ferramentas Financeiras
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/calculadora-juros-compostos"
                  className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center gap-1.5 transition-colors"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  Calculadora de Juros Compostos
                </Link>
              </li>
              <li>
                <Link
                  href="/simulador-financiamento"
                  className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center gap-1.5 transition-colors"
                >
                  <Home className="w-3.5 h-3.5" />
                  Simulador de Financiamento (SAC/Price)
                </Link>
              </li>
              <li>
                <Link
                  href="/simulador-investimentos"
                  className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center gap-1.5 transition-colors"
                >
                  <Landmark className="w-3.5 h-3.5" />
                  Comparador Selic, CDB, LCI e LCA
                </Link>
              </li>
              <li>
                <Link
                  href="/simulador-emprestimo"
                  className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center gap-1.5 transition-colors"
                >
                  <BadgePercent className="w-3.5 h-3.5" />
                  Simulador de Empréstimo & CET
                </Link>
              </li>
              <li>
                <Link
                  href="/conversor-moedas"
                  className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center gap-1.5 transition-colors"
                >
                  <Coins className="w-3.5 h-3.5" />
                  Conversor de Moedas & Câmbio
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Métodos & Transparência */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Metodologia & Cálculos
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Nossos simuladores utilizam as fórmulas financeiras oficiais do Banco Central do Brasil,
              alíquotas regressivas de Imposto de Renda da Receita Federal e cotações de câmbio comercial do mercado financeiro global.
            </p>
          </div>

          {/* Coluna 4: Aviso Legal */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              Aviso Educativo
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              As simulações são ferramentas didáticas para planejamento e não constituem recomendação de investimento ou proposta contratual de crédito. As rentabilidades e taxas podem variar conforme as instituições financeiras.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200/50 dark:border-slate-800/50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Owlmath. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1 text-[11px]">
            Desenvolvido com foco em precisão matemática e experiência do usuário.
          </p>
        </div>
      </div>
    </footer>
  );
}
