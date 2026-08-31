# 🦉 Owlmath - Matemática & Finanças Inteligentes

<div align="center">
  <img src="public/logoinvert.png" alt="Owlmath Logo" width="160" />

  <p align="center">
    <strong>Plataforma moderna, precisa e intuitiva para cálculos, simulações financeiras e conversão de moedas em tempo real.</strong>
  </p>

  <p align="center">
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react" alt="React" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript" alt="TypeScript" /></a>
    <img src="https://img.shields.io/badge/PWA-Enabled-10b981?style=for-the-badge&logo=pwa" alt="PWA Ready" />
  </p>
</div>

---

## 📖 Sobre o Projeto

O **Owlmath** foi desenvolvido para capacitar decisões financeiras inteligentes com base em precisão matemática, total transparência e uma experiência de usuário premium.

Inspirado na sabedoria analítica da coruja (*Owl*), o projeto conta com identidade visual refinada em **Glassmorphism (elementos translúcidos)**, suporte nativo a **Modo Claro & Modo Escuro**, responsividade absoluta e **PWA ativo** para instalação em celulares e computadores.

---

## 🛠️ Ferramentas Disponíveis

| Ferramenta | Descrição | Principais Recursos |
| :--- | :--- | :--- |
| 📈 **[Juros Compostos](src/app/calculadora-juros-compostos/)** | Planejamento patrimonial de longo prazo. | Aportes mensais, taxas a.a. / a.m., gráfico empilhado interativo e tabela ano a ano. |
| 🏠 **[Financiamento](src/app/simulador-financiamento/)** | Simulação de crédito para imóveis e veículos. | Alternância entre **Tabela SAC** e **Tabela Price**, comparativo de economia de juros e cronograma de parcelas. |
| 🏦 **[Investimentos em Renda Fixa](src/app/simulador-investimentos/)** | Comparador de rentabilidade líquida de mercado. | Comparativo simultâneo de **Tesouro Selic, CDB, LCI, LCA e Poupança**, com desconto oficial de IR regressivo e taxa B3. |
| 💳 **[Empréstimos](src/app/simulador-emprestimo/)** | Transparência no crédito pessoal e consignado. | Cálculo de parcelas, taxas administrativas (TAC) e **Custo Efetivo Total (CET)** anual e mensal. |
| 🪙 **[Conversor de Moedas](src/app/conversor-moedas/)** | Cotações em tempo real via API pública. | Conversão bidirecional entre **12 moedas** (Dólar, Euro, Real, Libra, Iene, Bitcoin, Ethereum, etc.), variação 24h e chips rápidos. |

---

## ✨ Destaques de Design & Arquitetura

- **Translucidez & Glassmorphism**: Cartões com `backdrop-blur-xl`, bordas refinadas e gradientes atmosféricos.
- **Dark / Light Mode**: Alternador dinâmico de tema com persistência local e ausência de flashes de layout (FOUC).
- **Progressive Web App (PWA)**:
  - Manifesto Web App e Service Worker com estratégia de cache *Stale-While-Revalidate*.
  - **Botão "Instalar App" universal**: Disparo de instalação nativa no Android/Desktop e modal com guia ilustrado para iOS (Safari).
- **SEO & Performance**:
  - Dados estruturados **Schema.org (JSON-LD)** (`WebApplication`, `FinanceApplication`, `FAQPage`).
  - Geração automática de `sitemap.xml` e `robots.txt`.
  - 100% de rotas pré-renderizadas estaticamente (SSG).

---

## 💻 Tecnologias Utilizadas

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Gráficos:** [Recharts](https://recharts.org/)
- **Temas:** [next-themes](https://github.com/pacocoursey/next-themes)
- **Cotações de Câmbio:** [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas)
- **Efeitos Visuais:** [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)

---

## 📁 Estrutura de Diretórios

```
owlmath/
├── public/
│   ├── logo.png                     # Logotipo Owlmath (Fundo Claro)
│   ├── logoinvert.png               # Logotipo Owlmath (Fundo Escuro)
│   └── sw.js                        # Service Worker para suporte offline
├── src/
│   ├── app/
│   │   ├── calculadora-juros-compostos/ # Ferramenta de Juros Compostos
│   │   ├── conversor-moedas/            # Conversor de Moedas em Tempo Real
│   │   ├── simulador-emprestimo/        # Simulador de Empréstimo & CET
│   │   ├── simulador-financiamento/     # Simulador SAC vs Price
│   │   ├── simulador-investimentos/     # Comparador de Renda Fixa
│   │   ├── globals.css                  # Estilos globais e Glassmorphism
│   │   ├── layout.tsx                   # Layout base com Header, Footer e ThemeProvider
│   │   ├── manifest.ts                  # Configuração PWA
│   │   ├── page.tsx                     # Página Inicial (Home)
│   │   ├── robots.ts                    # Diretrizes para robôs de busca
│   │   └── sitemap.ts                   # Mapa do site dinâmico
│   ├── components/
│   │   ├── charts/                      # Gráficos interativos (Recharts)
│   │   ├── layout/                      # Header, Footer, Navegação
│   │   ├── pwa/                         # Botão, Modal e Registro de PWA
│   │   ├── theme/                       # Provider e Toggle Dark/Light
│   │   └── ui/                          # GlassCard, CurrencyInput, etc.
│   └── lib/
│       ├── math/                        # Motores matemáticos financeiros
│       ├── formatters.ts                # Formatadores BRL, % e números
│       ├── seo.ts                       # Metadados e Schemas JSON-LD
│       └── utils.ts                     # Utilitários gerais
```

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 18.18+ ou superior
- Gerenciador de pacotes `npm`, `yarn`, `pnpm` ou `bun`

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/owlmath.git
cd owlmath
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para visualizar a plataforma.

### 4. Build de produção
```bash
npm run build
npm run start
```

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---

<div align="center">
  <sub>Criado com foco em precisão analítica e excelência em design. 🦉</sub>
</div>
