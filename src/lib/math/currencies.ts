export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  flag: string; // Emoji flag
  rateToBrl: number; // Quantos BRL vale 1 unidade dessa moeda
  variation24h?: number; // % variação 24h
  high?: number;
  low?: number;
  lastUpdated?: string;
}

export const DEFAULT_CURRENCIES: Record<string, CurrencyInfo> = {
  BRL: {
    code: "BRL",
    name: "Real Brasileiro",
    symbol: "R$",
    flag: "🇧🇷",
    rateToBrl: 1,
    variation24h: 0,
  },
  USD: {
    code: "USD",
    name: "Dólar Americano",
    symbol: "US$",
    flag: "🇺🇸",
    rateToBrl: 5.45,
    variation24h: 0.15,
  },
  EUR: {
    code: "EUR",
    name: "Euro",
    symbol: "€",
    flag: "🇪🇺",
    rateToBrl: 5.92,
    variation24h: -0.22,
  },
  GBP: {
    code: "GBP",
    name: "Libra Esterlina",
    symbol: "£",
    flag: "🇬🇧",
    rateToBrl: 7.05,
    variation24h: 0.08,
  },
  CAD: {
    code: "CAD",
    name: "Dólar Canadense",
    symbol: "C$",
    flag: "🇨🇦",
    rateToBrl: 4.02,
    variation24h: -0.11,
  },
  AUD: {
    code: "AUD",
    name: "Dólar Australiano",
    symbol: "A$",
    flag: "🇦🇺",
    rateToBrl: 3.65,
    variation24h: 0.35,
  },
  CHF: {
    code: "CHF",
    name: "Franco Suíço",
    symbol: "CHF",
    flag: "🇨🇭",
    rateToBrl: 6.28,
    variation24h: 0.05,
  },
  JPY: {
    code: "JPY",
    name: "Iene Japonês",
    symbol: "¥",
    flag: "🇯🇵",
    rateToBrl: 0.037,
    variation24h: -0.42,
  },
  CNY: {
    code: "CNY",
    name: "Yuan Chinês",
    symbol: "¥",
    flag: "🇨🇳",
    rateToBrl: 0.76,
    variation24h: 0.12,
  },
  ARS: {
    code: "ARS",
    name: "Peso Argentino",
    symbol: "$",
    flag: "🇦🇷",
    rateToBrl: 0.0057,
    variation24h: -0.85,
  },
  BTC: {
    code: "BTC",
    name: "Bitcoin",
    symbol: "₿",
    flag: "🪙",
    rateToBrl: 345000,
    variation24h: 1.82,
  },
  ETH: {
    code: "ETH",
    name: "Ethereum",
    symbol: "Ξ",
    flag: "💎",
    rateToBrl: 18200,
    variation24h: 2.15,
  },
};

export async function fetchLiveExchangeRates(): Promise<Record<string, CurrencyInfo>> {
  try {
    const pairs = "USD-BRL,EUR-BRL,GBP-BRL,CAD-BRL,AUD-BRL,CHF-BRL,JPY-BRL,CNY-BRL,ARS-BRL,BTC-BRL,ETH-BRL";
    const res = await fetch(`https://economia.awesomeapi.com.br/last/${pairs}`, {
      next: { revalidate: 300 }, // Cache de 5 minutos no Next.js
    });

    if (!res.ok) {
      return DEFAULT_CURRENCIES;
    }

    const data = await res.json();
    const updated = { ...DEFAULT_CURRENCIES };

    const mapping: Record<string, string> = {
      USDBRL: "USD",
      EURBRL: "EUR",
      GBPBRL: "GBP",
      CADBRL: "CAD",
      AUDBRL: "AUD",
      CHFBRL: "CHF",
      JPYBRL: "JPY",
      CNYBRL: "CNY",
      ARSBRL: "ARS",
      BTCBRL: "BTC",
      ETHBRL: "ETH",
    };

    for (const [key, code] of Object.entries(mapping)) {
      if (data[key] && updated[code]) {
        const item = data[key];
        const bid = parseFloat(item.bid);
        const pctChange = parseFloat(item.pctChange);
        const high = parseFloat(item.high);
        const low = parseFloat(item.low);

        updated[code] = {
          ...updated[code],
          rateToBrl: bid,
          variation24h: pctChange,
          high,
          low,
          lastUpdated: item.create_date,
        };
      }
    }

    return updated;
  } catch (err) {
    console.warn("Falha ao buscar cotações ao vivo, usando padrão:", err);
    return DEFAULT_CURRENCIES;
  }
}

export function convertCurrency(
  amount: number,
  fromCode: string,
  toCode: string,
  rates: Record<string, CurrencyInfo>
): number {
  if (amount <= 0 || isNaN(amount)) return 0;
  if (fromCode === toCode) return amount;

  const fromRate = rates[fromCode]?.rateToBrl ?? 1;
  const toRate = rates[toCode]?.rateToBrl ?? 1;

  // Converte primeiro para BRL, depois para a moeda destino
  const amountInBrl = amount * fromRate;
  const converted = amountInBrl / toRate;

  return converted;
}
