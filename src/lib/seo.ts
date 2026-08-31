import { Metadata } from "next";

export const siteConfig = {
  name: "Owlmath",
  title: "Owlmath | Finanças e Matemática Inteligente",
  description:
    "Simuladores financeiros gratuitos e precisos: Financiamento de Imóveis e Veículos (SAC/Price), Empréstimos e CET, Investimentos em Renda Fixa (Selic, CDB, LCI, LCA) e Calculadora de Juros Compostos.",
  url: "https://owlmath.com.br",
  ogImage: "/logo.png",
  keywords: [
    "simulador de financiamento",
    "calculadora de juros compostos",
    "simulador de investimentos",
    "simulador tesouro selic cdb lci lca",
    "simulador de empréstimo",
    "tabela sac e price",
    "custo efetivo total cet",
    "matemática financeira",
    "planejamento financeiro",
  ],
};

export function constructMetadata({
  title = siteConfig.title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  canonicalUrl,
}: {
  title?: string;
  description?: string;
  image?: string;
  canonicalUrl?: string;
} = {}): Metadata {
  return {
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords: siteConfig.keywords,
    authors: [{ name: "Owlmath Team" }],
    creator: "Owlmath",
    metadataBase: new URL(siteConfig.url),
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title,
      description,
      url: canonicalUrl || siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1024,
          height: 1024,
          alt: "Owlmath Logo",
        },
      ],
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@owlmath",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateCalculatorSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
    description,
  };
}
