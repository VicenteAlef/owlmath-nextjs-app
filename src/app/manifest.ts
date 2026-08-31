import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Owlmath - Finanças & Matemática Inteligente",
    short_name: "Owlmath",
    description:
      "Simuladores de financiamento, empréstimos, investimentos e juros compostos rápidos e precisos.",
    start_url: "/",
    display: "standalone",
    background_color: "#060b14",
    theme_color: "#0284c7",
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
