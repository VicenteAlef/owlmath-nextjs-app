import { Metadata } from "next";
import { constructMetadata, generateCalculatorSchema } from "@/lib/seo";
import { FinancingCalculator } from "./calculator";

export const metadata: Metadata = constructMetadata({
  title: "Simulador de Financiamento Imobiliário e Veículos (SAC e Price)",
  description:
    "Simule o financiamento da sua casa ou carro com a calculadora da Owlmath. Compare a Tabela SAC com a Tabela Price, veja o valor da primeira e última parcela e o total de juros.",
  canonicalUrl: "https://owlmath.com.br/simulador-financiamento",
});

export default function FinancingPage() {
  const jsonLd = generateCalculatorSchema({
    name: "Simulador de Financiamento Owlmath (SAC vs Price)",
    description:
      "Simulação completa de financiamento de imóveis e veículos com cronograma de parcelas e comparação entre Tabela SAC e Price.",
    url: "https://owlmath.com.br/simulador-financiamento",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FinancingCalculator />
    </>
  );
}
