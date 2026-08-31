import { Metadata } from "next";
import { constructMetadata, generateCalculatorSchema } from "@/lib/seo";
import { InvestmentSimulator } from "./calculator";

export const metadata: Metadata = constructMetadata({
  title: "Simulador de Renda Fixa: Tesouro Selic, CDB, LCI e LCA",
  description:
    "Compare em tempo real a rentabilidade líquida do Tesouro Selic, CDB, LCI, LCA e Poupança com o simulador da Owlmath. Desconto automático da tabela regressiva de IR e taxa B3.",
  canonicalUrl: "https://owlmath.com.br/simulador-investimentos",
});

export default function InvestmentPage() {
  const jsonLd = generateCalculatorSchema({
    name: "Simulador de Investimentos Renda Fixa Owlmath",
    description:
      "Comparador de rentabilidade líquida entre CDB, Tesouro Selic, LCI e LCA considerando impostos e custódia.",
    url: "https://owlmath.com.br/simulador-investimentos",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InvestmentSimulator />
    </>
  );
}
