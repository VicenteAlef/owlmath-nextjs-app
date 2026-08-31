import { Metadata } from "next";
import { constructMetadata, generateCalculatorSchema } from "@/lib/seo";
import { LoanCalculator } from "./calculator";

export const metadata: Metadata = constructMetadata({
  title: "Simulador de Empréstimo Pessoal e Consignado com CET",
  description:
    "Calcule o valor das parcelas do seu empréstimo e descubra o Custo Efetivo Total (CET) real com o simulador da Owlmath. Simulação transparente com juros, IOF e taxas.",
  canonicalUrl: "https://owlmath.com.br/simulador-emprestimo",
});

export default function LoanPage() {
  const jsonLd = generateCalculatorSchema({
    name: "Simulador de Empréstimo Owlmath (CET & Parcelas)",
    description:
      "Calculadora de parcelas de empréstimo com simulação de taxa de juros, IOF e Custo Efetivo Total (CET).",
    url: "https://owlmath.com.br/simulador-emprestimo",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LoanCalculator />
    </>
  );
}
