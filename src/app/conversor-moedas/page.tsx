import { Metadata } from "next";
import { constructMetadata, generateCalculatorSchema } from "@/lib/seo";
import { CurrencyConverter } from "./converter";
import { fetchLiveExchangeRates } from "@/lib/math/currencies";

export const metadata: Metadata = constructMetadata({
  title: "Conversor de Moedas Online em Tempo Real (Dólar, Euro, Libra e Cripto)",
  description:
    "Converta valores entre Dólar, Euro, Real, Libra, Iene, Bitcoin e outras moedas com cotações atualizadas em tempo real. Gratuito, rápido e preciso.",
  canonicalUrl: "https://owlmath.com.br/conversor-moedas",
});

export default async function CurrencyConverterPage() {
  const initialRates = await fetchLiveExchangeRates();

  const jsonLd = generateCalculatorSchema({
    name: "Conversor de Moedas Owlmath",
    description:
      "Conversão de moedas estrangeiras em tempo real para o Real Brasileiro e principais moedas globais.",
    url: "https://owlmath.com.br/conversor-moedas",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CurrencyConverter initialRates={initialRates} />
    </>
  );
}
