import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { PwaInstallButton } from "@/components/pwa/PwaInstallButton";
import {
  TrendingUp,
  Home as HomeIcon,
  Landmark,
  BadgePercent,
  Coins,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Smartphone,
  CheckCircle,
  HelpCircle,
  Download,
} from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Owlmath | Simuladores Financeiros & Matemática Inteligente",
  description:
    "Ferramentas financeiras gratuitas e precisas: Simulador de Financiamento SAC/Price, Calculadora de Juros Compostos, Comparador de Renda Fixa (Selic, CDB, LCI, LCA), Empréstimos com CET e Conversor de Moedas ao vivo.",
});

const TOOLS = [
  {
    title: "Juros Compostos",
    subtitle: "Planejamento de Longo Prazo",
    description:
      "Simule o crescimento exponencial do seu patrimônio com aportes mensais, taxas personalizadas e gráficos interativos ano a ano.",
    href: "/calculadora-juros-compostos",
    icon: TrendingUp,
    badge: "Mais Popular",
    color: "from-sky-500/20 to-blue-600/20",
    borderGlow: "group-hover:border-sky-500/50",
    metrics: "Projeção até 50 anos",
  },
  {
    title: "Financiamento Imóvel & Veículo",
    subtitle: "Tabela SAC vs Tabela Price",
    description:
      "Descubra o valor exato da 1ª e da última parcela. Compare a economia de juros entre os sistemas SAC e Price com cronograma completo.",
    href: "/simulador-financiamento",
    icon: HomeIcon,
    badge: "Crédito Inteligente",
    color: "from-indigo-500/20 to-purple-600/20",
    borderGlow: "group-hover:border-indigo-500/50",
    metrics: "Cronograma Mês a Mês",
  },
  {
    title: "Investimentos em Renda Fixa",
    subtitle: "Selic, CDB, LCI, LCA & Poupança",
    description:
      "Compare o rendimento líquido real lado a lado. Cálculo automático da tabela regressiva de IR e custódia da B3.",
    href: "/simulador-investimentos",
    icon: Landmark,
    badge: "Comparativo Líquido",
    color: "from-emerald-500/20 to-teal-600/20",
    borderGlow: "group-hover:border-emerald-500/50",
    metrics: "Desconto de IR Oficial",
  },
  {
    title: "Empréstimo Pessoal & Consignado",
    subtitle: "Custo Efetivo Total (CET)",
    description:
      "Calcule o valor das parcelas e veja quanto você realmente pagará em juros e taxas antes de contratar um empréstimo.",
    href: "/simulador-emprestimo",
    icon: BadgePercent,
    badge: "Transparência Total",
    color: "from-amber-500/20 to-orange-600/20",
    borderGlow: "group-hover:border-amber-500/50",
    metrics: "Cálculo de CET Real",
  },
  {
    title: "Conversor de Moedas",
    subtitle: "Câmbio Comercial ao Vivo",
    description:
      "Converta Dólar, Euro, Real, Libra, Iene, Bitcoin e Ethereum com taxas de câmbio atualizadas em tempo real via API.",
    href: "/conversor-moedas",
    icon: Coins,
    badge: "Tempo Real",
    color: "from-cyan-500/20 to-sky-600/20",
    borderGlow: "group-hover:border-cyan-500/50",
    metrics: "12 Moedas Globais",
  },
];

const FAQS = [
  {
    q: "O Owlmath é gratuito? Preciso fazer cadastro?",
    a: "O Owlmath é 100% gratuito e não exige nenhum cadastro ou dado pessoal. Todos os cálculos são executados diretamente no seu navegador em milissegundos com privacidade total.",
  },
  {
    q: "Como o simulador de investimentos calcula o Imposto de Renda?",
    a: "Utilizamos a tabela regressiva oficial da Receita Federal (22,5% até 180 dias, 20% até 360 dias, 17,5% até 720 dias e 15% acima de 720 dias) para Tesouro Selic e CDBs, enquanto LCI e LCA são calculados com isenção total de IR.",
  },
  {
    q: "Qual a diferença entre a Tabela SAC e a Tabela Price?",
    a: "Na Tabela SAC as parcelas são decrescentes (começam mais altas e vão diminuindo), gerando menos juros totais ao longo do tempo. Na Tabela Price as parcelas são fixas do início ao fim do contrato.",
  },
  {
    q: "Como instalar o Owlmath no meu celular ou computador (PWA)?",
    a: "Basta clicar no botão 'Instalar App' presente no topo do site ou no banner desta página. Em celulares Android ou computadores Chrome/Edge a instalação é automática. No iPhone (Safari), toque em Compartilhar e selecione 'Adicionar à Tela de Início'.",
  },
  {
    q: "De onde vêm as cotações do conversor de moedas?",
    a: "As taxas cambiais do Conversor de Moedas são obtidas diretamente através de API de cotações financeiras em tempo real, cobrindo o câmbio comercial do Banco Central e dos mercados internacionais.",
  },
];

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="space-y-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs sm:text-sm font-semibold border border-sky-500/20 backdrop-blur-md shadow-sm">
          <Sparkles className="w-4 h-4 text-sky-500 animate-pulse" />
          <span>Inteligência Matemática para suas Finanças</span>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Decisões financeiras com a{" "}
            <span className="text-gradient">precisão dos números</span>
          </h1>
          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Simule financiamentos, compare investimentos em renda fixa, calcule juros compostos, descubra o CET de empréstimos e converta moedas em tempo real.
          </p>
        </div>

        {/* Quick CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/calculadora-juros-compostos"
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 transition-all hover:scale-105 active:scale-95"
          >
            <span>Calcular Juros Compostos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/conversor-moedas"
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm border border-slate-200/80 dark:border-slate-700/80 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
          >
            <span>Conversor de Moedas</span>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 pt-8 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span>100% Anônimo & Seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Cálculos em Tempo Real</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-sky-500" />
            <span>PWA Instalável</span>
          </div>
        </div>
      </section>

      {/* Tools Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Nossas Ferramentas Gratuitas
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Escolha um simulador abaixo para iniciar sua análise financeira detalhada
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group focus:outline-none block"
              >
                <GlassCard
                  hoverEffect
                  className={`p-7 h-full flex flex-col justify-between space-y-6 ${tool.borderGlow}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-sky-600 dark:text-sky-400 border border-slate-200/80 dark:border-slate-700/80 shadow-md group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                        {tool.badge}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        {tool.subtitle}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {tool.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-400 dark:text-slate-500">
                      {tool.metrics}
                    </span>
                    <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400 group-hover:translate-x-1 transition-transform">
                      Acessar Ferramenta
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* PWA Dedicated Promo Card Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard
          variant="highlight"
          className="p-8 sm:p-10 border-sky-500/30 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-emerald-500/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-bold">
                <Smartphone className="w-4 h-4" />
                <span>Aplicativo PWA Disponível</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Tenha o Owlmath direto na tela inicial do seu celular
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Instale em segundos sem ocupar a memória do aparelho. Funciona offline, abre em tela cheia e carrega instantaneamente.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <PwaInstallButton variant="hero" />
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Why Owlmath / Differentials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-3 lg:col-span-1">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-500">
                Por que o Owlmath?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Transparência e exatidão matemática
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Muitas calculadoras na internet escondem taxas, arredondam valores ou vendem seus dados para instituições financeiras. O Owlmath foi criado para ser o padrão ouro em honestidade analítica.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:col-span-2">
              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  Fórmulas Oficiais
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Modelos de amortização SAC e Price fiéis às diretrizes do Sistema Financeiro Nacional.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  Privacidade Absoluta
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Nenhum dado é salvo em servidor ou vendido para terceiros. Seus números são seus.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  Velocidade Instantânea
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Respostas imediatas conforme você digita os valores, sem recarregamentos de página.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <Download className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  App PWA Instalável
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Instale como aplicativo nativo em seu Android, iOS, Windows ou Mac em 1 clique.
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <HelpCircle className="w-3.5 h-3.5 text-sky-500" />
            <span>Perguntas Frequentes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Tire suas dúvidas sobre o Owlmath
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <GlassCard key={index} className="p-6 space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
