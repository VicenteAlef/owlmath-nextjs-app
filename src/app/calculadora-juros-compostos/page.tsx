import { Metadata } from "next";
import { constructMetadata, generateCalculatorSchema } from "@/lib/seo";
import { CompoundInterestCalculator } from "./calculator";

export const metadata: Metadata = constructMetadata({
  title: "Calculadora de Juros Compostos Online Grátis",
  description:
    "Calcule o crescimento do seu patrimônio com a Calculadora de Juros Compostos da Owlmath. Simule aportes mensais, taxas anuais/mensais e visualize a evolução gráfica ano a ano.",
  canonicalUrl: "https://owlmath.com.br/calculadora-juros-compostos",
});

export default function CompoundInterestPage() {
  const jsonLd = generateCalculatorSchema({
    name: "Calculadora de Juros Compostos Owlmath",
    description:
      "Simule o efeito dos juros compostos ao longo do tempo com aportes mensais e taxas de rentabilidade.",
    url: "https://owlmath.com.br/calculadora-juros-compostos",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CompoundInterestCalculator />
    </>
  );
}
